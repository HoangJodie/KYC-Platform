import { Link } from "react-router-dom";
import { useClientsQuery } from "./queries";

export default function ClientsPage() {
  const { data, isLoading, isError } = useClientsQuery();

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Clients</h1>
      {isLoading && <p>Loading...</p>}
      {isError && <p className="text-red-600">Failed to load</p>}
      {data && (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-4 py-2 text-left">ID</th>
                <th className="px-4 py-2 text-left">Username</th>
                <th className="px-4 py-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((u) => (
                <tr key={u.id} className="border-t">
                  <td className="px-4 py-2">{u.id}</td>
                  <td className="px-4 py-2">{u.username}</td>
                  <td className="px-4 py-2 space-x-2">
                    <Link className="text-blue-600" to={`/profile/${u.id}`}>Profile</Link>
                    <Link className="text-blue-600" to={`/kyc/${u.id}`}>KYC</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
