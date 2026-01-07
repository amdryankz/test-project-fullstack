"use client";

import { FormEvent, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

interface Group {
  id: number;
  name: string;
  weight: number;
  groupItems: GroupItem[];
}

interface GroupItem {
  id: number;
  name: string;
  weight: number;
  groupItemOptions: GroupItemOption[];
}

interface GroupItemOption {
  id: number;
  name: string;
  weight: number;
}

interface Application {
  id: number;
  no: number;
  name: string;
  birthPlace: string;
  birthDate: string;
  gender: string;
  postCode: number;
  address: string;
  applicationInformations: ApplicationInformation[];
}

interface ApplicationInformation {
  groupItemOptionId: number;
}

export default function EditApplicationPage() {
  const params = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  const [groups, setGroups] = useState<Group[]>([]);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    no: 0,
    name: "",
    birthPlace: "",
    birthDate: "",
    gender: "LAKI_LAKI",
    postCode: "",
    address: "",
    optionIds: [] as number[],
  });

  useEffect(() => {
    if (params.id) {
      Promise.all([fetchGroups(), fetchApplication()]);
    }
  }, [params.id]);

  const fetchApplication = async () => {
    try {
      const response = await fetch(`/api/application/${params.id}`, {
        credentials: "include",
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      const app: Application = result.data;
      const optionIds = app.applicationInformations.map(
        (info) => info.groupItemOptionId
      );

      setFormData({
        no: app.no,
        name: app.name,
        birthPlace: app.birthPlace,
        birthDate: app.birthDate.split("T")[0],
        gender: app.gender,
        postCode: app.postCode.toString(),
        address: app.address,
        optionIds,
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load application data"
      );
    }
  };

  const fetchGroups = async () => {
    try {
      const response = await fetch("/api/group", {
        credentials: "include",
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      setGroups(result.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load form data");
    } finally {
      setLoadingData(false);
    }
  };

  const handleOptionChange = (optionIdStr: string, groupItemId: number) => {
    const optionId = parseInt(optionIdStr);
    if (!optionId) return;

    setFormData((prev) => {
      const currentOptions = prev.optionIds;
      const groupItemOptions =
        groups.flatMap((g) => g.groupItems).find((gi) => gi.id === groupItemId)
          ?.groupItemOptions || [];

      const otherGroupItemOptionIds = groupItemOptions.map((o) => o.id);
      const filteredOptions = currentOptions.filter(
        (id) => !otherGroupItemOptionIds.includes(id)
      );

      return {
        ...prev,
        optionIds: [...filteredOptions, optionId],
      };
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`/api/application/${params.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          ...formData,
          postCode: parseInt(formData.postCode),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      router.push(`/application`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  if (loadingData) {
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

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link
            href={`/application/${params.id}`}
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
            Back to Detail
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900">
              Edit Application
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              Update the information below
            </p>
          </div>

          {error && (
            <div className="mb-6 rounded-lg bg-red-50 border border-red-200 p-4">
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
                <span className="text-sm text-red-800">{error}</span>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Full Name *
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  className="w-full h-12.5 px-4 py-3 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>

              <div>
                <label
                  htmlFor="gender"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Gender *
                </label>
                <select
                  id="gender"
                  required
                  className="w-full h-12.5 px-4 py-3 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  value={formData.gender}
                  onChange={(e) =>
                    setFormData({ ...formData, gender: e.target.value })
                  }
                >
                  <option value="LAKI_LAKI">Laki-laki</option>
                  <option value="PEREMPUAN">Perempuan</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="birthPlace"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Birth Place *
                </label>
                <input
                  id="birthPlace"
                  type="text"
                  required
                  className="w-full h-12.5 px-4 py-3 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  value={formData.birthPlace}
                  onChange={(e) =>
                    setFormData({ ...formData, birthPlace: e.target.value })
                  }
                />
              </div>

              <div>
                <label
                  htmlFor="birthDate"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Birth Date *
                </label>
                <input
                  id="birthDate"
                  type="date"
                  required
                  className="w-full h-12.5 px-4 py-3 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  value={formData.birthDate}
                  onChange={(e) =>
                    setFormData({ ...formData, birthDate: e.target.value })
                  }
                />
              </div>

              <div>
                <label
                  htmlFor="postCode"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Post Code *
                </label>
                <input
                  id="postCode"
                  type="number"
                  required
                  className="w-full h-12.5 px-4 py-3 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  value={formData.postCode}
                  onChange={(e) =>
                    setFormData({ ...formData, postCode: e.target.value })
                  }
                />
              </div>

              <div className="md:col-span-2">
                <label
                  htmlFor="address"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Address *
                </label>
                <textarea
                  id="address"
                  required
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Assessment Questions
              </h3>
              <div className="space-y-6">
                {groups.map((group) => (
                  <div key={group.id} className="bg-gray-50 rounded-lg p-6">
                    <h4 className="text-md font-semibold text-gray-800 mb-4">
                      {group.name}
                    </h4>

                    <div className="space-y-4">
                      {group.groupItems.map((item) => {
                        const selectedOptionId = item.groupItemOptions.find(
                          (opt) => formData.optionIds.includes(opt.id)
                        )?.id;

                        return (
                          <div
                            key={item.id}
                            className="bg-white rounded-lg p-4"
                          >
                            <label
                              htmlFor={`groupItem-${item.id}`}
                              className="block text-sm font-medium text-gray-700 mb-2"
                            >
                              {item.name}
                            </label>
                            <select
                              id={`groupItem-${item.id}`}
                              required
                              className="w-full h-12.5 px-4 py-3 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                              value={selectedOptionId || ""}
                              onChange={(e) =>
                                handleOptionChange(e.target.value, item.id)
                              }
                            >
                              <option value="">Select an option</option>
                              {item.groupItemOptions.map((option) => (
                                <option key={option.id} value={option.id}>
                                  {option.name}
                                </option>
                              ))}
                            </select>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-4 pt-6 border-t">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 disabled:cursor-not-allowed transition duration-150"
              >
                {loading ? "Updating..." : "Update Application"}
              </button>
              <Link
                href={`/application/${params.id}`}
                className="px-6 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition duration-150"
              >
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
