import { useParams } from "react-router-dom";
import { useAppSelector } from "../../store";
import { useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Kyc } from "./types";
import { useKycQuery } from "./queries";
import { useUpsertKycMutation } from "./mutations";
import { useSubmitReviewMutation } from "../review/mutations";
import { Button, Input, Select, Card } from "../../components/ui";
import Section from "./components/Section";
import Row from "./components/Row";
import { kycSchema, type KycForm, kycDefaultValues } from "./validation";
import { useAutoNetWorth } from "./hooks";

export default function KycPage() {
  const params = useParams();
  const viewUserId = Number(params.userId);
  const { user } = useAppSelector((s) => s.auth);
  const isOfficer = user?.role === "OFFICER";
  const isOwn = user?.id === viewUserId;
  const readOnly = isOfficer || !isOwn;

  const { data, isLoading } = useKycQuery(viewUserId);

  const form = useForm<KycForm>({ resolver: zodResolver(kycSchema), defaultValues: kycDefaultValues(viewUserId), mode: "onBlur" });

  const incomesArray = useFieldArray({ control: form.control, name: "incomes" });
  const assetsArray = useFieldArray({ control: form.control, name: "assets" });
  const liabsArray = useFieldArray({ control: form.control, name: "liabilities" });
  const sowlArray = useFieldArray({ control: form.control, name: "sourcesOfWealth" });

  useEffect(() => { if (data) form.reset(data); }, [data]);
  useAutoNetWorth(form);

  const mutation = useUpsertKycMutation(viewUserId);
  const submitReview = useSubmitReviewMutation(viewUserId);

  const onSubmit = (values: KycForm) => mutation.mutate(values as Kyc);

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">KYC</h1>
      {isLoading && <p>Loading...</p>}
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Section title="Incomes" readOnly={readOnly} onAdd={() => incomesArray.append({ type: "SALARY", amount: 0 })}>
          {incomesArray.fields.map((f, idx) => (
            <Row key={f.id} readOnly={readOnly} onRemove={() => incomesArray.remove(idx)}>
              <Select disabled={readOnly} {...form.register(`incomes.${idx}.type` as const)}>
                <option value="SALARY">Salary</option>
                <option value="INVESTMENT">Investment</option>
                <option value="OTHERS">Others</option>
              </Select>
              <Input type="number" disabled={readOnly} {...form.register(`incomes.${idx}.amount`, { valueAsNumber: true })} />
            </Row>
          ))}
        </Section>

        <Section title="Assets" readOnly={readOnly} onAdd={() => assetsArray.append({ type: "BOND", amount: 0 })}>
          {assetsArray.fields.map((f, idx) => (
            <Row key={f.id} readOnly={readOnly} onRemove={() => assetsArray.remove(idx)}>
              <Select disabled={readOnly} {...form.register(`assets.${idx}.type` as const)}>
                <option value="BOND">Bond</option>
                <option value="LIQUIDITY">Liquidity</option>
                <option value="REAL_ESTATE">Real Estate</option>
                <option value="OTHERS">Others</option>
              </Select>
              <Input type="number" disabled={readOnly} {...form.register(`assets.${idx}.amount`, { valueAsNumber: true })} />
            </Row>
          ))}
        </Section>

        <Section title="Liabilities" readOnly={readOnly} onAdd={() => liabsArray.append({ type: "PERSONAL_LOAN", amount: 0 })}>
          {liabsArray.fields.map((f, idx) => (
            <Row key={f.id} readOnly={readOnly} onRemove={() => liabsArray.remove(idx)}>
              <Select disabled={readOnly} {...form.register(`liabilities.${idx}.type` as const)}>
                <option value="PERSONAL_LOAN">Personal Loan</option>
                <option value="REAL_ESTATE_LOAN">Real Estate Loan</option>
                <option value="OTHERS">Others</option>
              </Select>
              <Input type="number" disabled={readOnly} {...form.register(`liabilities.${idx}.amount`, { valueAsNumber: true })} />
            </Row>
          ))}
        </Section>

        <Section title="Source of Wealth" readOnly={readOnly} onAdd={() => sowlArray.append({ type: "INHERITANCE", amount: 0 })}>
          {sowlArray.fields.map((f, idx) => (
            <Row key={f.id} readOnly={readOnly} onRemove={() => sowlArray.remove(idx)}>
              <Select disabled={readOnly} {...form.register(`sourcesOfWealth.${idx}.type` as const)}>
                <option value="INHERITANCE">Inheritance</option>
                <option value="DONATION">Donation</option>
              </Select>
              <Input type="number" disabled={readOnly} {...form.register(`sourcesOfWealth.${idx}.amount`, { valueAsNumber: true })} />
            </Row>
          ))}
        </Section>

        <Card>
          <h2 className="font-semibold mb-3">Experience and Risk</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm">Experience</label>
              <Select disabled={readOnly} {...form.register("experience")}>
                <option value="<5">&lt; 5 years</option>
                <option value=">5<10">&gt; 5 and &lt; 10 years</option>
                <option value=">10">&gt; 10 years</option>
              </Select>
            </div>
            <div>
              <label className="block text-sm">Risk Tolerance</label>
              <Select disabled={readOnly} {...form.register("riskTolerance")}>
                <option value="10">10%</option>
                <option value="30">30%</option>
                <option value="ALL_IN">All-in</option>
              </Select>
            </div>
            <div>
              <label className="block text-sm">Net Worth</label>
              <Input readOnly className="bg-gray-50" {...form.register("netWorth", { valueAsNumber: true })} />
            </div>
          </div>
        </Card>

        {!readOnly && (
          <div className="flex justify-between">
            <Button variant="link" type="button" onClick={() => submitReview.mutate()}>Submit for Review</Button>
            <Button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? "Saving..." : "Save KYC"}
            </Button>
          </div>
        )}
      </form>
    </div>
  );
}
