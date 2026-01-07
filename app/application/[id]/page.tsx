"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

interface Application {
  id: number;
  no: number;
  name: string;
  birthPlace: string;
  birthDate: string;
  gender: string;
  postCode: number;
  address: string;
  totalScore: number;
  riskStatus: string;
  applicationInformations: ApplicationInformation[];
}

interface ApplicationInformation {
  id: number;
  groupItemOption: {
    id: number;
    name: string;
    weight: number;
    groupItem: {
      id: number;
      name: string;
      weight: number;
      group: {
        id: number;
        name: string;
        weight: number;
      };
    };
  };
}

export default function ApplicationDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [application, setApplication] = useState<Application | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (params.id) {
      fetchApplication();
    }
  }, [params.id]);

  const fetchApplication = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/application/${params.id}`, {
        credentials: "include",
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      setApplication(result.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this application?")) {
      return;
    }

    try {
      const response = await fetch(`/api/application/${params.id}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.message);
      }

      router.push("/application");
    } catch (err) {
      alert(
        err instanceof Error ? err.message : "Failed to delete application"
      );
    }
  };

  const getRiskStatusColor = (status: string) => {
    switch (status) {
      case "LOW":
        return "bg-green-100 text-green-800 border-green-200";
      case "MEDIUM":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "HIGH":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <svg
          className="animate-spin h-8 w-8 text-indigo-600"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
      </div>
    );
  }

  if (error || !application) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg bg-red-50 border border-red-200 p-4">
            <div className="flex items-center">
              <svg
                className="h-5 w-5 text-red-400 mr-2"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-sm text-red-800">
                {error || "Application not found"}
              </span>
            </div>
          </div>
          <div className="mt-4">
            <Link
              href="/application"
              className="text-indigo-600 hover:text-indigo-700"
            >
              Back to Applications
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const groupedAnswers = application.applicationInformations.reduce(
    (acc, info) => {
      const groupName = info.groupItemOption.groupItem.group.name;
      if (!acc[groupName]) {
        acc[groupName] = [];
      }
      acc[groupName].push(info);
      return acc;
    },
    {} as Record<string, ApplicationInformation[]>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link
            href="/application"
            className="text-indigo-600 hover:text-indigo-700 flex items-center gap-2"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Applications
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="bg-linear-to-r from-indigo-600 to-indigo-700 px-8 py-6">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold text-white">
                  {application.name}
                </h1>
                <p className="text-indigo-100 mt-1">
                  Application #{application.no}
                </p>
              </div>
              <div className="flex gap-2">
                <Link
                  href={`/application/${application.id}/edit`}
                  className="px-4 py-2 bg-white text-indigo-600 rounded-lg font-semibold hover:bg-indigo-50 transition duration-150"
                >
                  Edit
                </Link>
                <button
                  onClick={handleDelete}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition duration-150"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
                  Personal Information
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-gray-500">Full Name</label>
                    <p className="text-lg font-medium text-gray-900">
                      {application.name}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-500">Gender</label>
                    <p className="text-lg font-medium text-gray-900">
                      {application.gender.replace("_", " ")}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-500">
                      Birth Place & Date
                    </label>
                    <p className="text-lg font-medium text-gray-900">
                      {application.birthPlace},{" "}
                      {new Date(application.birthDate).toLocaleDateString(
                        "id-ID",
                        { day: "numeric", month: "long", year: "numeric" }
                      )}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
                  Contact Information
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-gray-500">Address</label>
                    <p className="text-lg font-medium text-gray-900">
                      {application.address}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-500">Post Code</label>
                    <p className="text-lg font-medium text-gray-900">
                      {application.postCode}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t pt-8">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
                Risk Assessment
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-indigo-50 rounded-lg p-6">
                  <label className="text-sm text-indigo-600 font-semibold">
                    Total Score
                  </label>
                  <p className="text-4xl font-bold text-indigo-900 mt-2">
                    {application.totalScore.toFixed(2)}
                  </p>
                </div>
                <div
                  className={`rounded-lg border-2 p-6 ${getRiskStatusColor(
                    application.riskStatus
                  )}`}
                >
                  <label className="text-sm font-semibold">Risk Status</label>
                  <p className="text-4xl font-bold mt-2">
                    {application.riskStatus}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t pt-8 mt-8">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
                Assessment Answers
              </h3>
              <div className="space-y-6">
                {Object.entries(groupedAnswers).map(([groupName, answers]) => (
                  <div key={groupName} className="bg-gray-50 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">
                      {groupName}
                    </h4>
                    <div className="space-y-3">
                      {answers.map((info) => (
                        <div
                          key={info.id}
                          className="bg-white rounded-lg p-4 border"
                        >
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <p className="text-sm font-medium text-gray-700">
                                {info.groupItemOption.groupItem.name}
                              </p>
                              <p className="text-base text-gray-900 mt-1">
                                {info.groupItemOption.name}
                              </p>
                            </div>
                            <span className="ml-4 px-3 py-1 bg-indigo-100 text-indigo-800 text-sm font-semibold rounded-full">
                              Score: {info.groupItemOption.weight}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
