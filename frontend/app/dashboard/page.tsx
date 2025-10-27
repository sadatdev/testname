"use client";

import { useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { AuthProvider } from "@/components/AuthProvider";
import { useEffect, useState } from "react";
import apiClient from "@/lib/api-client";
import Link from "next/link";
import "@/types/auth";

function DashboardContent() {
  const { data: session } = useSession();
  const router = useRouter();
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        const response = await apiClient.get("/user/dashboard");
        setDashboardData(response.data);
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchDashboardData();
  }, []);

  const handleSignOut = async () => {
    await authClient.signOut();
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900">
                User Dashboard
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              {(session?.user as any)?.role === "admin" && (
                <Link
                  href="/admin"
                  className="text-sm font-medium text-blue-600 hover:text-blue-500"
                >
                  Admin Panel
                </Link>
              )}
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Welcome, {session?.user?.name}!
              </h2>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <div className="bg-blue-50 overflow-hidden shadow rounded-lg">
                  <div className="px-4 py-5 sm:p-6">
                    <dt className="text-sm font-medium text-blue-900 truncate">
                      Email
                    </dt>
                    <dd className="mt-1 text-lg font-semibold text-blue-600">
                      {session?.user?.email}
                    </dd>
                  </div>
                </div>

                <div className="bg-green-50 overflow-hidden shadow rounded-lg">
                  <div className="px-4 py-5 sm:p-6">
                    <dt className="text-sm font-medium text-green-900 truncate">
                      Role
                    </dt>
                    <dd className="mt-1 text-lg font-semibold text-green-600 capitalize">
                      {(session?.user as any)?.role}
                    </dd>
                  </div>
                </div>

                <div className="bg-purple-50 overflow-hidden shadow rounded-lg">
                  <div className="px-4 py-5 sm:p-6">
                    <dt className="text-sm font-medium text-purple-900 truncate">
                      Email Verified
                    </dt>
                    <dd className="mt-1 text-lg font-semibold text-purple-600">
                      {session?.user?.emailVerified ? "Yes" : "No"}
                    </dd>
                  </div>
                </div>
              </div>

              {loading ? (
                <div className="mt-6 text-center">
                  <p className="text-gray-500">Loading dashboard data...</p>
                </div>
              ) : dashboardData ? (
                <div className="mt-6 bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Dashboard Status
                  </h3>
                  <p className="text-gray-700">{dashboardData.message}</p>
                </div>
              ) : null}

              <div className="mt-6">
                <h3 className="text-lg font-medium text-gray-900 mb-3">
                  Quick Actions
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-md text-sm font-medium">
                    Update Profile
                  </button>
                  <button className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-3 rounded-md text-sm font-medium">
                    Settings
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <AuthProvider requireAuth>
      <DashboardContent />
    </AuthProvider>
  );
}
