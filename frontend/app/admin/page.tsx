"use client";

import { useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { AuthProvider } from "@/components/AuthProvider";
import { useEffect, useState } from "react";
import apiClient from "@/lib/api-client";
import Link from "next/link";
import "@/types/auth";

function AdminContent() {
  const { data: session } = useSession();
  const router = useRouter();
  const [adminData, setAdminData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAdminData() {
      try {
        const response = await apiClient.get("/admin/dashboard");
        setAdminData(response.data);
      } catch (error) {
        console.error("Failed to fetch admin data:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchAdminData();
  }, []);

  const handleSignOut = async () => {
    await authClient.signOut();
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-gray-900 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-white">Admin Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                href="/dashboard"
                className="text-sm font-medium text-gray-300 hover:text-white"
              >
                User Dashboard
              </Link>
              <button
                onClick={handleSignOut}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  Admin Panel
                </h2>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
                  Administrator
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <div className="bg-indigo-50 overflow-hidden shadow rounded-lg">
                  <div className="px-4 py-5 sm:p-6">
                    <dt className="text-sm font-medium text-indigo-900 truncate">
                      Total Users
                    </dt>
                    <dd className="mt-1 text-3xl font-semibold text-indigo-600">
                      0
                    </dd>
                  </div>
                </div>

                <div className="bg-green-50 overflow-hidden shadow rounded-lg">
                  <div className="px-4 py-5 sm:p-6">
                    <dt className="text-sm font-medium text-green-900 truncate">
                      Active Sessions
                    </dt>
                    <dd className="mt-1 text-3xl font-semibold text-green-600">
                      0
                    </dd>
                  </div>
                </div>

                <div className="bg-yellow-50 overflow-hidden shadow rounded-lg">
                  <div className="px-4 py-5 sm:p-6">
                    <dt className="text-sm font-medium text-yellow-900 truncate">
                      Pending Approvals
                    </dt>
                    <dd className="mt-1 text-3xl font-semibold text-yellow-600">
                      0
                    </dd>
                  </div>
                </div>

                <div className="bg-red-50 overflow-hidden shadow rounded-lg">
                  <div className="px-4 py-5 sm:p-6">
                    <dt className="text-sm font-medium text-red-900 truncate">
                      Failed Logins
                    </dt>
                    <dd className="mt-1 text-3xl font-semibold text-red-600">
                      0
                    </dd>
                  </div>
                </div>
              </div>

              {loading ? (
                <div className="mt-6 text-center">
                  <p className="text-gray-500">Loading admin data...</p>
                </div>
              ) : adminData ? (
                <div className="mt-6 bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Admin Status
                  </h3>
                  <p className="text-gray-700">{adminData.message}</p>
                </div>
              ) : null}

              <div className="mt-6">
                <h3 className="text-lg font-medium text-gray-900 mb-3">
                  Admin Actions
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-3 rounded-md text-sm font-medium">
                    Manage Users
                  </button>
                  <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-md text-sm font-medium">
                    View Analytics
                  </button>
                  <button className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-3 rounded-md text-sm font-medium">
                    System Settings
                  </button>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-lg font-medium text-gray-900 mb-3">
                  Your Admin Info
                </h3>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-700">
                    <span className="font-medium">Name:</span>{" "}
                    {session?.user?.name}
                  </p>
                  <p className="text-sm text-gray-700 mt-2">
                    <span className="font-medium">Email:</span>{" "}
                    {session?.user?.email}
                  </p>
                  <p className="text-sm text-gray-700 mt-2">
                    <span className="font-medium">Role:</span>{" "}
                    <span className="uppercase font-semibold text-red-600">
                      {(session?.user as any)?.role}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminPage() {
  return (
    <AuthProvider requireAuth requireAdmin>
      <AdminContent />
    </AuthProvider>
  );
}
