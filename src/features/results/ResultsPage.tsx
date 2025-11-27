import { useAppSelector } from "../../store";
import { useResultsQuery } from "./queries";
import { useUsersQuery } from "../users/queries";

export default function ResultsPage() {
  const { user } = useAppSelector((s) => s.auth);
  const { data: results } = useResultsQuery();
  const { data: users } = useUsersQuery();

  const userMap = new Map((users ?? []).map((u) => [u.id, u.username]));
  const rows = (results ?? []).filter((r) => (user?.role === "OFFICER" ? true : r.userId === user?.id));

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Results</h1>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Date</th>
              <th className="px-4 py-2 text-left">Final Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t">
                <td className="px-4 py-2">{userMap.get(r.userId) ?? r.userId}</td>
                <td className="px-4 py-2">{new Date(r.reviewedAt).toLocaleString()}</td>
                <td className="px-4 py-2">{r.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
