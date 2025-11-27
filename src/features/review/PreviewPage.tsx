import { Button } from "../../components/ui";
import { useReviewsQuery } from "./queries";
import { useApproveReviewMutation, useRejectReviewMutation } from "./mutations";
import { useUsersQuery } from "../users/queries";

export default function PreviewPage() {
  const { data: reviews } = useReviewsQuery();
  const { data: users } = useUsersQuery();
  const approve = useApproveReviewMutation();
  const reject = useRejectReviewMutation();

  const userMap = new Map(users?.map((u) => [u.id, u.username]) ?? []);

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Pending Review</h1>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Date</th>
              <th className="px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {(reviews ?? []).map((r) => (
              <tr key={r.id} className="border-t">
                <td className="px-4 py-2">{userMap.get(r.userId) ?? r.userId}</td>
                <td className="px-4 py-2">{new Date(r.submittedAt).toLocaleString()}</td>
                <td className="px-4 py-2 space-x-2">
                  <Button variant="link" className="text-green-700" onClick={() => approve.mutate(r.id)} disabled={approve.isPending}>Approve</Button>
                  <Button variant="link" className="text-red-700" onClick={() => reject.mutate(r.id)} disabled={reject.isPending}>Reject</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
