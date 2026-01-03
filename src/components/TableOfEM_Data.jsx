import React, { useState } from "react";
import { CiEdit } from "react-icons/ci";
import { FaRegEye } from "react-icons/fa";
import { GrLinkNext, GrLinkPrevious } from "react-icons/gr";

const TableOfEM_Data = () => {
  const employees = [
    {
      id: "EMP001",
      name: "Ashik Khan",
      department: "IT",
      designation: "Frontend Developer",
      roleLevel: "Mid",
      email: "ashik.khan@company.com",
      phone: "+8801712345678",
      joiningDate: "2023-01-15",
      dob: "1997-04-10",
      salary: 55000,
      status: "Active",
      location: "Dhaka",
      avatar: "https://randomuser.me/api/portraits/men/1.jpg",
    },
    {
      id: "EMP002",
      name: "Rafiq Ahmed",
      department: "HR",
      designation: "HR Manager",
      roleLevel: "Senior",
      email: "rafiq.ahmed@company.com",
      phone: "+8801723456789",
      joiningDate: "2022-09-10",
      dob: "1989-07-22",
      salary: 75000,
      status: "Active",
      location: "Chittagong",
      avatar: "https://randomuser.me/api/portraits/men/2.jpg",
    },
    {
      id: "EMP003",
      name: "Nabila Chowdhury",
      department: "Finance",
      designation: "Accountant",
      roleLevel: "Mid",
      email: "nabila.chowdhury@company.com",
      phone: "+8801734567890",
      joiningDate: "2021-06-25",
      dob: "1995-12-05",
      salary: 52000,
      status: "Active",
      location: "Dhaka",
      avatar: "https://randomuser.me/api/portraits/women/3.jpg",
    },
    {
      id: "EMP004",
      name: "Tariq Islam",
      department: "IT",
      designation: "Backend Developer",
      roleLevel: "Senior",
      email: "tariq.islam@company.com",
      phone: "+8801745678901",
      joiningDate: "2022-12-05",
      dob: "1992-03-18",
      salary: 70000,
      status: "Inactive",
      location: "Sylhet",
      avatar: "https://randomuser.me/api/portraits/men/4.jpg",
    },
    {
      id: "EMP005",
      name: "Shamima Akter",
      department: "Marketing",
      designation: "Marketing Executive",
      roleLevel: "Junior",
      email: "shamima.akter@company.com",
      phone: "+8801756789012",
      joiningDate: "2023-03-20",
      dob: "1998-09-12",
      salary: 40000,
      status: "Active",
      location: "Dhaka",
      avatar: "https://randomuser.me/api/portraits/women/5.jpg",
    },
    {
      id: "EMP006",
      name: "Imran Hossain",
      department: "IT",
      designation: "Full Stack Developer",
      roleLevel: "Senior",
      email: "imran.hossain@company.com",
      phone: "+8801767890123",
      joiningDate: "2021-08-18",
      dob: "1990-02-28",
      salary: 75000,
      status: "Active",
      location: "Chittagong",
      avatar: "https://randomuser.me/api/portraits/men/6.jpg",
    },
    {
      id: "EMP007",
      name: "Farhana Yasmin",
      department: "Finance",
      designation: "Senior Accountant",
      roleLevel: "Senior",
      email: "farhana.yasmin@company.com",
      phone: "+8801778901234",
      joiningDate: "2020-11-12",
      dob: "1988-06-15",
      salary: 80000,
      status: "Inactive",
      location: "Khulna",
      avatar: "https://randomuser.me/api/portraits/women/7.jpg",
    },
    {
      id: "EMP008",
      name: "Sabbir Ahmed",
      department: "IT",
      designation: "DevOps Engineer",
      roleLevel: "Mid",
      email: "sabbir.ahmed@company.com",
      phone: "+8801789012345",
      joiningDate: "2022-05-09",
      dob: "1993-11-20",
      salary: 60000,
      status: "Active",
      location: "Dhaka",
      avatar: "https://randomuser.me/api/portraits/men/8.jpg",
    },
    {
      id: "EMP009",
      name: "Nusrat Jahan",
      department: "HR",
      designation: "HR Executive",
      roleLevel: "Junior",
      email: "nusrat.jahan@company.com",
      phone: "+8801790123456",
      joiningDate: "2023-02-28",
      dob: "1996-08-30",
      salary: 45000,
      status: "Active",
      location: "Dhaka",
      avatar: "https://randomuser.me/api/portraits/women/9.jpg",
    },
    {
      id: "EMP010",
      name: "Rashed Khan",
      department: "Marketing",
      designation: "SEO Specialist",
      roleLevel: "Mid",
      email: "rashed.khan@company.com",
      phone: "+8801801234567",
      joiningDate: "2021-09-15",
      dob: "1992-05-22",
      salary: 52000,
      status: "Active",
      location: "Chittagong",
      avatar: "https://randomuser.me/api/portraits/men/10.jpg",
    },
    {
      id: "EMP011",
      name: "Lina Akter",
      department: "Finance",
      designation: "Junior Accountant",
      roleLevel: "Junior",
      email: "lina.akter@company.com",
      phone: "+8801812345678",
      joiningDate: "2023-04-05",
      dob: "1999-07-14",
      salary: 40000,
      status: "Active",
      location: "Sylhet",
      avatar: "https://randomuser.me/api/portraits/women/11.jpg",
    },
    {
      id: "EMP012",
      name: "Imtiaz Uddin",
      department: "IT",
      designation: "QA Engineer",
      roleLevel: "Mid",
      email: "imtiaz.uddin@company.com",
      phone: "+8801823456789",
      joiningDate: "2022-10-01",
      dob: "1994-12-08",
      salary: 55000,
      status: "Active",
      location: "Dhaka",
      avatar: "https://randomuser.me/api/portraits/men/12.jpg",
    },
    {
      id: "EMP013",
      name: "Tahmina Rahman",
      department: "Marketing",
      designation: "Content Writer",
      roleLevel: "Junior",
      email: "tahmina.rahman@company.com",
      phone: "+8801834567890",
      joiningDate: "2023-06-12",
      dob: "1997-03-27",
      salary: 42000,
      status: "Active",
      location: "Khulna",
      avatar: "https://randomuser.me/api/portraits/women/13.jpg",
    },
  ];

  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;
  const filtered = employees.filter(
    (emp) =>
      emp.name.toLocaleLowerCase().includes(search.toLocaleLowerCase()) ||
      emp.department.toLocaleLowerCase().includes(search.toLocaleLowerCase()) ||
      emp.status.toLocaleLowerCase().includes(search.toLocaleLowerCase())
  );
  const totalPages = Math.ceil(filtered.length / pageSize);

  const currentData = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  return (
    <div className="pt-10 w-[90%] mx-auto">
      <div className="mb-4 flex justify-between items-center">
        <input
          type="text"
          placeholder="Search by name, dept, job, status..."
          className="border p-2 rounded w-1/2"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="overflow-x-auto text-black border ">
        <table className="w-full   border-collapse text-gray-800">
          {/* head */}
          <thead className="bg-black text-white text-sm">
            <tr className="">
              <th className="px-4 py-2">ID</th>
              <th className="px-4 py-2">Avatar</th>
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2">Department</th>
              <th className="px-4 py-2">Role</th>
              <th className="px-4 py-2">Salary</th>
              <th className="px-4 py-2">Action</th>
            </tr>
          </thead>

          <tbody className=" text-sm">
            {currentData.map((emp, idx) => (
              <tr
                className={` ${
                  idx % 2 === 0 ? "bg-white/60" : ""
                } duration-150 `}
              >
                <td className="px-4 py-2 font-medium">{emp.id}</td>
                <td className="px-4 py-2">
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="mask mask-squircle h-12 w-12">
                        <img src={emp.avatar} alt={emp.name} />
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-2">
                  {emp.name}
                  <br />
                  <span className="badge badge-info badge-sm">{emp.email}</span>
                </td>

                <td>
                  <span
                    className={`px-4 py-2 rounded-md text-xs font-semibold ${
                      emp.status === "Active"
                        ? "bg-green-200 text-green-700"
                        : "bg-red-300 text-red-700"
                    }`}
                  >
                    {" "}
                    {emp.status}
                  </span>
                </td>
                <td className="px-4 py-2">{emp.department}</td>
                <td>
                  <span
                    className={`px-2 py-1 rounded-md text-xs font-semibold ${
                      emp.roleLevel === "Junior"
                        ? "bg-blue-200 text-blue-700"
                        : emp.roleLevel === "Mid"
                        ? "bg-red-200 text-red-700"
                        : "bg-green-200 text-green-700"
                    }`}
                  >
                    {emp.roleLevel}
                  </span>
                </td>
                <td className="text-green-400 font-medium">{emp.salary}</td>
                <td className="flex gap-2 px-4 py-2">
                  <button className="btn bg-transparent text-sky-500 btn-sm border border-sky-500">
                    <FaRegEye size={15} />
                  </button>
                  <button className="btn bg-transparent text-red-500 btn-sm border border-red-500">
                    <CiEdit />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Pagination */}
      <div className="flex justify-center gap-2 mt-4">
        <button
          className="px-3 py-1 border rounded disabled:opacity-50"
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
        >
          <GrLinkPrevious />
        </button>
        {[...Array(totalPages)].map((_, idx) => (
          <button
            key={idx}
            className={`px-3 py-1 border rounded ${
              currentPage === idx + 1 ? "bg-green-500 text-white" : ""
            }`}
            onClick={() => setCurrentPage(idx + 1)}
          >
            {idx + 1}
          </button>
        ))}
        <button
          className="px-3 py-1 border rounded disabled:opacity-50"
          onClick={() =>
            setCurrentPage((prev) => Math.min(prev + 1, totalPages))
          }
          disabled={currentPage === totalPages}
        >
          <GrLinkNext />
        </button>
      </div>
    </div>
  );
};

export default TableOfEM_Data;
