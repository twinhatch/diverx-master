import React, { useMemo, useState, useEffect, useContext } from 'react'
import Table from '@/components/table'
import { useRouter } from 'next/router'
import { userContext } from './_app';
import isAuth from '@/components/isAuth';

function Driver(props) {
    const router = useRouter()
    
    const Id = () => {
        <div className=" flex items-center justify-center text-[16px]">
           <p> 002 </p>
        </div> 
    }
    const name = ({ value }) => (
        <div className=" flex items-center justify-center text-[16px]">
            <p>{value}</p>
        </div>
    );
    
    const email = ({ value }) => (
        <div className=" flex items-center justify-center text-[16px]">
            <p>{value}</p>
        </div>
    );
    
    const date = ({ value }) => (
        <div className=" flex items-center justify-center text-[16px]">
            <p>{value}</p>
        </div>
    );
    
    const mobile = ({ value }) => (
        <div className=" flex items-center justify-center text-[16px] ">
            <p>{value}</p>
        </div>
    );
    
    const See = () => (
        <div className=" flex items-center justify-center">
            <button className="text-black bg-gray-300 px-6 py-2 rounded-[4.5px] text-[14px]">See</button>
        </div>
    );

    const columns = useMemo(
        () => [
            {
                Header: "ID",
                accessor: "Id",
                Cell: Id,
            },
            {
                Header: "Name",
                accessor: "name",
                Cell: name,
            },
            {
                Header: "Email",
                accessor: "email",
                Cell: email,
            },
            // {
            //     Header: "Date",
            //     accessor: "date",
            //     Cell: date,
            // },
           
            {
                Header: "Mobile",
                accessor: "mobile",
                Cell: mobile,
            },
            {
                Header: "Know more",
                Cell: See,
            },
        ],
        []
    );
 
        const customData = [
            { Id: "001", name: "Product A", email: "productA@example.com", date: "2025-02-09", mobile: "1234567890" },
            { Id: "002", name: "Product B", email: "productB@example.com", date: "2025-02-09", mobile: "0987654321" },
            { Id: "003", name: "Product c", email: "productc@example.com", date: "2025-02-09", mobile: "0987654321" },
            { Id: "004", name: "Product d", email: "productd@example.com", date: "2025-02-09", mobile: "0987654321" },
            { Id: "005", name: "Product e", email: "producte@example.com", date: "2025-02-09", mobile: "0987654321" },
            { Id: "006", name: "Product f", email: "productf@example.com", date: "2025-02-09", mobile: "0987654321" },
            { Id: "007", name: "Product g", email: "productg@example.com", date: "2025-02-09", mobile: "0987654321" },
            
        ];
       

    return (
        <div className=" w-full h-full bg-black md:pt-8 pt-5 pb-5 pl-8 pr-8 overflow-y-auto">
             <div className="pt-5 md:pb-32 pb-28  px-5 rounded-[12px] md:mt-5 mt-5">
          <div className='bg-white border border-custom-lightGrayColor flex justify-between w-full md:h-[70px] rounded-[10px] md:py-0 py-2 md:px-0 px-5'>
                    <div className='md:grid md:grid-cols-10 grid-cols-1 w-full h-full '>
                        <div className='flex md:justify-center justify-start items-center md:border-r md:border-r-custom-lightGrayColor'>
                            <img className='w-[20px] h-[23px]' src='/filterImg.png' />
                        </div>
                        <div className='flex md:justify-center justify-start items-center md:border-r md:border-r-custom-lightGrayColor md:pt-0 pt-5 md:pb-0 pb-3'>
                            <p className='text-custom-black text-sm	font-bold'>Filter By</p>
                        </div>
                        <div className='col-span-8 flex md:flex-row flex-col md:justify-between justify-start md:items-center items-start'>
                            <div className='flex items-center'>
                                <p className='text-custom-black font-semibold text-sm md:pl-3'>Date</p>
                               
                            </div>
                        </div>
                    </div>
                    <div className='w-96 flex justify-end items-center pr-5'>
                        <button className='text-white bg-black p-2 rounded-md' onClick={()=>{router.push('addDriver')}}>
                        Add Diver
                        </button>
                    </div>
                </div>          
            <Table columns={columns} data={customData} />
            </div>
           
        </div>
    )
}

export default isAuth(Driver)
