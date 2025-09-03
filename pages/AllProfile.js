import React, { useEffect, useState } from 'react';
import 'tailwindcss/tailwind.css';
import isAuth from '@/components/isAuth';
import { MdOutlineFileDownload } from "react-icons/md";
import { useRouter } from 'next/router';
import { Api } from '@/services/service2';

const ProfileCards = (props) => {
  const router = useRouter();
  const [employees, setEmployees] = useState([]);
  const [activeFilter, setActiveFilter] = useState('ALL SERVERS');
  const [isAdmin, setIsAdmin] = useState(false);
  const [isHr, setIsHr] = useState(false);
  const [isCurrentlyWorking, setIsCurrentlyWorking] = useState(false);

  useEffect(() => {
    const userDetail = localStorage.getItem("userDetail");
    if (userDetail) {
      const user = JSON.parse(userDetail);
      setIsAdmin(user?.type === 'ADMIN');
      setIsHr(user?.type === 'HR');
      setIsCurrentlyWorking(user?.iscurrentlyworking);
    }
    getData();
  }, []);

  const getData = (filterRole = '') => {
    props.loader(true);
    const endpoint = filterRole ? `api/filterrole/${filterRole}` : 'api/getAll';

    Api("get", endpoint, router).then(
      (res) => {
        props.loader(false);
        setEmployees(res.data);
      },
      (err) => {
        props.loader(false);
        props.toaster({ type: "error", message: err?.data?.message || err?.message });
      }
    );
  };
  const handleFilterClick = (filter) => {
    setActiveFilter(filter);
    let roleParam = '';

    switch (filter) {
      case 'D.M.T':
        roleParam = 'D.M.T';
        break;
      case 'ON JOB':
        roleParam = 'OnJob';
        break;
      case '3.1u Air':
        roleParam = '3.1u Air';
        break;
      case '3.1u SAT':
        roleParam = '3.1u SAT';
        break;
      case '3.2u SAT':
        roleParam = '3.2u SAT';
        break;
      case 'Air Diver':
        roleParam = 'Air Diver';
        break;
      case 'SAT Diver':
        roleParam = 'SAT Diver';
        break;
      case '3.2u Air':
        roleParam = '3.2u Air';
        break;
      case 'SKIPPERS':
        roleParam = 'Skipper';
        break;
      case 'VISA-RE-ENTRY ALERT':
        roleParam = 'VisaReEntry';
        break;
      case 'DUE FOR LEAVE':
        roleParam = 'DueLeave';
        break;
      case 'Supervisor':
        roleParam = 'Supervisor';
        break;
      default:
        roleParam = '';
    }

    getData(roleParam);
  };

  const handleDriverClick = (id) => {
    if (isAdmin) {
      router.push(`/addDriver?id=${id}`);
    }
  };

  const calculateDays = (employee) => { 
    const workingDays = employee.workingdays || [];
    let totalWorkingDaysinslot = 0;
    let totalWorkingDays = 0;
    let totalVacationDays = 0;
    let allWorkingDaysInYear = 0;

    const currentDate = new Date();

    // Calculate total working days from the workingdays array
    if (Array.isArray(workingDays) && workingDays.length > 0) {
        workingDays.forEach(period => {
            if (period.startworkingdate && period.endworkingdate) {
                const startDate = new Date(period.startworkingdate);
                const endDate = new Date(period.endworkingdate);

                if (startDate <= endDate) {
                    const timeDiff = endDate.getTime() - startDate.getTime();
                    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1; 

                    totalWorkingDaysinslot += daysDiff; 
                }
            }
        });

        allWorkingDaysInYear = totalWorkingDaysinslot;
    }

    // Check for vacation days
    if (employee.vacationdate) {
        const vacationStartDate = new Date(employee.vacationdate);
        if (vacationStartDate <= currentDate) {
            const timeDiff = currentDate.getTime() - vacationStartDate.getTime();
            totalVacationDays = Math.ceil(timeDiff / (1000 * 3600 * 24)) ; 
        }
    }

    
    if (employee.workigdate) {
        const workingStartDate = new Date(employee.workigdate);
        if (workingStartDate <= currentDate) {
            const timeDiff = currentDate.getTime() - workingStartDate.getTime();
            totalWorkingDays = Math.ceil(timeDiff / (1000 * 3600 * 24)) ;
        }
    }

    return { totalWorkingDays, totalVacationDays, allWorkingDaysInYear };
  };


  const filters = ['ALL SERVERS', 'ON JOB', '3.1u Air', '3.2u Air', 'D.M.T', 'VISA-RE-ENTRY ALERT', 'SKIPPERS', 'Air Diver', '3.1u SAT', '3.2u SAT', 'SAT Diver', 'Supervisor', 'DUE FOR LEAVE'];

  return (
    <div className="bg-black text-white overflow-scroll h-full pt-8 ps-4 md:ps-8 md:pb-28 pb-20">

      <div className='flex justify-between'>
        <h1 className="text-[32px] font-bold pb-4">Filters</h1>
        {isAdmin && (
          <div className='w-96 flex justify-end items-center pr-5'>
            <button
              className='text-white bg-black border-[1px] border-white px-4 py-3 rounded-md'
              onClick={() => router.push('addDriver')}
            >
              Add Driver
            </button>
          </div>
        )}
      </div>

      <div className="flex justify-between items-center mb-4">
        <div className="flex space-x-4 w-full overflow-x-scroll pb-3 mr-6">
          {filters.map((filter) => (
            <button
              key={filter}
              className={`min-w-[150px] border-[1px] px-[2px] py-[2px] rounded-[4px] ${activeFilter === filter
                ? 'bg-white text-black border-white'
                : 'bg-transparent text-white border-white'
                }`}
              onClick={() => handleFilterClick(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="m-2 md:m-0 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 lg:gap-3 gap-4 xl:gap-7 md:pt-8 pr-4">
        {employees.map((employee, index) => {
          const {  totalWorkingDays, totalVacationDays, allWorkingDaysInYear } = calculateDays(employee);

          return (
            <div
              key={index}
              className={`bg-white text-black rounded-lg shadow-lg p-4 relative ${isAdmin ? 'cursor-pointer' : ''} ${isHr ? (employee.iscurrentlyworking ? "border-green-500 border-[5px]" : "border-red-500 border-[5px]") : "border-2"
                }`}
            >
              <div onClick={() => handleDriverClick(employee._id || employee.id)}>
                <img
                  alt="Profile picture"
                  className="w-24 h-24 rounded-full mx-auto"
                  src={employee.profilePhoto}
                />
                <div className="text-center text-[14px] font-semibold mt-4 border-[1px] rounded-[10px] border-[#AFAFAF] p-2">
                  <h2 className="font-bold">{employee.name}</h2>
                  <p>Badge: {employee.badgeNo}</p>
                  <p>{employee.role}</p>
                  <p>Currently in: {employee.location}</p>
                  {isHr && (
                    <p>Total Work Days In the past year : {allWorkingDaysInYear}</p>
                  )}

                  {isHr && (
                    employee.iscurrentlyworking ? (
                      <p>Working Days: {totalWorkingDays}</p>
                    ) : (
                      <p>Vacation Days: {totalVacationDays}</p>
                    )
                  )}

                </div>
              </div>
              <div className="absolute top-2 right-2 cursor-pointer" onClick={() => router.push(`/downloadPdf?id=${employee?._id}`)}>
                <MdOutlineFileDownload />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default isAuth(ProfileCards);