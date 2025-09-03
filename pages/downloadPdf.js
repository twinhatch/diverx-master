import isAuth from "@/components/isAuth";
import { Api } from "@/services/service2";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import generatePDF, { usePDF, Margin } from "react-to-pdf";
import { Download } from 'lucide-react';

function DownloadPdf(props) {
  const router = useRouter();
  const [driverData, setDriverData] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [pageIndex, setPageIndex] = useState(1);
  const [profileImageBase64, setProfileImageBase64] = useState();
  const { toPDF, targetRef } = usePDF({
    filename: `${new Date().getTime()}-${router.query.number}.pdf`,
    method: "open",
    outputType: "base64",
    page: {
      // margin is in MM, default is Margin.NONE = 0
      margin: Margin.SMALL,
      // default is 'A4'
      format: "letter",
      // format: [595.28, 841.89]

      // default is 'portrait'
      // orientation: 'landscape',
    },
    unit: "px",

    //  format: [595.28, 841.89],
  });

  const id = router.query.id;
  console.log("id ::", id);
  const [documents, setDocument] = useState([]);
  const [experience, setExperience] = useState([]);
  useEffect(() => {
    if (id) {
      getData(id);
      getExperience(id);
    }
  }, [id]);

  const getData = (id) => {
    props.loader(true);
    Api("get", `api/get-driver/${id}`, "", router).then(
      (res) => {
        props.loader(false);
        console.log("res========>", res);
        if (res?.status) {
          setDriverData(res?.data);
          setDocument(res.data.Alldocuments)
          setExperience(res.data.AllExperience)
          // convertImageToBase64(res?.data?.profilePhoto);

          fetchImages(res?.data?.profilePhoto);
        }
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "err", message: err?.data?.message });
      }
    );
  };

  const [workExperience, setWorkExperience] = useState([])
  const getExperience = (id) => {
    props.loader(true);
    Api("get", `api/getexpbydiver/${id}`, "", router).then(
      (res) => {
        props.loader(false);
        console.log("res========>", res.data);
        if (res?.status) {
          setWorkExperience(res.data)
        }
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "err", message: err?.data?.message });
      }
    );
  };


  console.log("Driver Data ::", driverData);
  console.log("profile photo ::", profileImageBase64);

  // const convertImageToBase64 = async (imageUrl) => {
  //   try {
  //     const response = await fetch(imageUrl);
  //     const blob = await response.blob();
  //     const reader = new FileReader();
  //     reader.onloadend = () => {
  //       setProfileImageBase64(reader.result);
  //     };
  //     reader.readAsDataURL(blob);
  //   } catch (error) {
  //     console.error("Error converting image to Base64:", error);
  //   }
  // };

  const fetchImages = async (data) => {
    console.log(data);
    props.loader(true);
    Api("post", "api/convertbase64", { keys: data }, router).then(
      (res) => {
        props.loader(false);
        if (res.status) {
          setProfileImageBase64(res.data.base64);
        }
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.data?.message });
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };

  // const workExperiences = [
  //   {
  //     dates: "Mar – 2024 To May 2024",
  //     contractor: "SAFEEN Survey & Subsea",
  //     client: "N.M.D.C",
  //     position: "D.M.T/AIR DIVER",
  //     vessel: "Onshore",
  //     task: "INSPECTION OF SHEET PILES, WELDING PATCH ON SHEET PILES",
  //   },
  //   {
  //     dates: "Sep – 2023 To Oct – 2023",
  //     contractor: "N.P.C.C",
  //     client: "N.M.D.C",
  //     position: "D.M.T/AIR DIVER",
  //     vessel: "Jetty Zodiac",
  //     task: "CRACK REPAIR ON BLOCKS",
  //   },
  //   {
  //     dates: "Dec – 2022 To May – 2023",
  //     contractor: "N.P.C.C",
  //     client: "N.M.D.C",
  //     position: "D.M.T/AIR DIVER",
  //     vessel: "Arabian Ann Barge, Zodiac",
  //     task: "BLOCK PLACING",
  //   },
  //   {
  //     dates: "May – 2022 To Oct – 2022",
  //     contractor: "N.P.C.C",
  //     client: "N.M.D.C",
  //     position: "D.M.T/AIR DIVER",
  //     vessel: "WAVE 823 Barge",
  //     task: "SCREEDING, INSPECTION, BLOCK PLACING.",
  //   },
  //   {
  //     dates: "OCT- 2021 To May – 2022",
  //     contractor: "OFCO",
  //     client: "AD PORTS",
  //     position: "D.M.T/AIR DIVER",
  //     vessel: "ONSHORE- GHAWAS BOAT",
  //     task:
  //       "ACCROPODES, UNDERLAYER ARMOUR ROCKS AND GEOTEXTILE INSPECTION, SEABED SURVEY.",
  //   },
  //   {
  //     dates: "AUG- 2021 To SEP- 2021",
  //     contractor: "DIVETECH MARINE ENGINEERING SERVICES.",
  //     client: "ADOC JAPAN",
  //     position: "D.M.T/AIR DIVER",
  //     vessel: "MY ATLAS GARNET",
  //     task: "SURVEY, PIPELINE INSPECTION AND MARKING, JACKET INSPECTION.",
  //   },
  //   {
  //     dates: "MAR- 2021 To JULY- 2021",
  //     contractor: "DIVETECH MARINE ENGINEERING SERVICES.",
  //     client: "N.M.D.C",
  //     position: "D.M.T/AIR DIVER",
  //     vessel: "ONSHORE",
  //     task:
  //       "UNDERWATER WELDING OF SPOOLS AND FENDERS. BOLT TIGHTENING AND INSPECTION.",
  //   },
  // ];

  const handleDownloadPdf = () => {
    props.loader(true);
    setIsGenerating(true);

    setTimeout(() => {
      toPDF().then(() => {
        setIsGenerating(false);

        props.loader(false);
      });
    }, 500);
  };

  // const handleDownloadWord = () => {
  //   props.loader(true);
  //   setIsGenerating(true);

  //   if (!targetRef.current) {
  //     console.error("Element with ref 'targetRef' not found");
  //     props.loader(false);
  //     return;
  //   }
  //   const content = targetRef.current.innerHTML;

  //   const wordDocument = `
  //     <html xmlns:o='urn:schemas-microsoft-com:office:office' 
  //           xmlns:w='urn:schemas-microsoft-com:office:word' 
  //           xmlns='http://www.w3.org/TR/REC-html40'>

  //     <head>
  //       <meta charset='utf-8'>
  //       <style>
  //         body {
  //           font-family: Arial, sans-serif;
  //           padding: 20px;
  //           font-size: 14px;
  //         }
  //         h1 {
  //           text-align: center;
  //           color: #333;
  //         }
  //         table {
  //           width: 100%;
  //           border-collapse: collapse;
  //           margin-top: 10px;
  //         }
  //         th, td {
  //           border: 1px solid #000;
  //           padding: 8px;
  //           text-align: left;
  //         }
  //         th {
  //           background-color: #f2f2f2;
  //           font-weight: bold;
  //         }
  //         p {
  //           border: 1px solid #000;
  //           padding: 8px;
  //           text-align: left;
  //         }
  //         span {
  //           border: 1px solid #000;
  //           padding: 8px;
  //           text-align: left;
  //         }
  //         img {
  //           width: 52px;
  //           height: 50px;
  //         }
  //         .bg-white {
  //           background-color: #ffffff;
  //         }
  //         .bg-blue-700 {
  //           background-color: #1d4ed8; /* Tailwind's blue-700 */
  //           color: white;
  //         }
  //         .text-black {
  //           color: #000000;
  //         }
  //         .text-blue-700 {
  //           color: #1d4ed8; /* Tailwind's blue-700 */
  //         }
  //         .font-bold {
  //           font-weight: bold;
  //         }
  //         .text-center {
  //           text-align: center;
  //         }
  //         .border {
  //           border: 1px solid #000;
  //         }
  //         .border-black {
  //           border-color: #000;
  //         }
  //         .p-1 {
  //           padding: 0.25rem;
  //         }
  //         .p-2 {
  //           padding: 0.5rem;
  //         }
  //         .p-4 {
  //           padding: 1rem;
  //         }
  //         .py-2 {
  //           padding-top: 0.5rem;
  //           padding-bottom: 0.5rem;
  //         }
  //         .py-4 {
  //           padding-top: 1rem;
  //           padding-bottom: 1rem;
  //         }
  //         .px-4 {
  //           padding-left: 1rem;
  //           padding-right: 1rem;
  //         }
  //         .mx-auto {
  //           margin-left: auto;
  //           margin-right: auto;
  //         }
  //         .w-full {
  //           width: 100%;
  //         }
  //         .text-3xl {
  //           font-size: 1.875rem;
  //         }
  //         .text-2xl {
  //           font-size: 1.5rem;
  //         }
  //         .text-md {
  //           font-size: 1rem;
  //         }
  //         .flex {
  //           display: flex;
  //         }
  //         .justify-between {
  //           justify-content: space-between;
  //         }
  //         .items-center {
  //           align-items: center;
  //         }
  //         .grid {
  //           display: grid;
  //         }
  //         .grid-cols-3 {
  //           grid-template-columns: repeat(3, 1fr);
  //         }
  //         .border-t {
  //           border-top: 1px solid #000;
  //         }
  //         .border-b {
  //           border-bottom: 1px solid #000;
  //         }
  //         .border-l {
  //           border-left: 1px solid #000;
  //         }
  //         .border-r {
  //           border-right: 1px solid #000;
  //         }
  //         .w-16{
  //         width: 4rem;
  //         hieght:4rem;
  //         }
  //       </style>
  //     </head>
  //     <body>
  //       ${content}
  //     </body>
  //     </html>`;

  //   // Create a Blob with the HTML content
  //   const blob = new Blob(['\ufeff', wordDocument], { type: 'application/msword' });

  //   // Create download link
  //   const url = URL.createObjectURL(blob);
  //   const fileName = `${new Date().getTime()}-${router.query.number || "document"}.doc`;

  //   // Create a temporary link for downloading
  //   const link = document.createElement('a');
  //   link.href = url;
  //   link.download = fileName;
  //   document.body.appendChild(link);

  //   // Trigger download
  //   link.click();

  //   // Clean up
  //   document.body.removeChild(link);
  //   URL.revokeObjectURL(url);
  //   props.loader(false);
  //   setIsGenerating(false);
  // };



  const dateStr = driverData?.SeamansbookexpiryDate;
  const passportDate = driverData?.passportExpiry;
  const offShoretDate = driverData?.Offshoremedicalexpirydate;
  const optimaDate = driverData?.OPTIMAPassExpiry;
  const DOB = driverData?.DOB;

  let dateOfOptima;
  let dateOfBirth;
  let offDate;
  let strDate;
  let formattedDate;

  if (DOB) {
    const date = new Date(DOB);
    dateOfBirth = date.toISOString().split("T")[0];
  }
  if (optimaDate) {
    const date = new Date(optimaDate);
    dateOfOptima = date.toISOString().split("T")[0];
  }

  if (offShoretDate) {
    const date = new Date(offShoretDate);
    offDate = date.toISOString().split("T")[0];
  }

  if (dateStr) {
    const date = new Date(dateStr);
    formattedDate = date.toISOString().split("T")[0];
    console.log(formattedDate);
  }

  if (passportDate) {
    const date = new Date(passportDate);
    strDate = date.toISOString().split("T")[0];
  }


  const handleDownload = (url, name) => {
    const a = document.createElement('a');
    a.href = url;
    const extension = url.split('.').pop().split('?')[0];
    const fileName = name ? `${name}.${extension}` : `downloaded_file.${extension}`;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };
  const formatDateForInput = (isoString) => {
    if (!isoString) return '';
    return new Date(isoString).toISOString().split('T')[0];
  };

  const calculateAge = (dob) => {

    const birthDate = new Date(dob);
    if (isNaN(birthDate.getTime())) {
      console.log("Invalid date format. Please provide a valid date.");
    }

    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();


    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    return age;
  }
  const countryName = driverData?.DivingMedical?.CourntryName;
  const formattedCountryName = countryName === "United Arab Emirates" ? "U.A.E." : countryName;

  const Logobase64Image =
    "data:image/png;base64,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";


  //   const formatCountryName = () => {
  //     const words = countryName.split(' ');
  //     if (words.length === 3) {
  //         return words.map(word => word.charAt(0).toUpperCase() + '.').join('');
  //     }
  //     return countryName;
  // };

  return (
    <div className="flex flex-col items-center bg-white" >

      <div className="bg-white w-[1024px] p-5" ref={targetRef}>
        <div style={{ height: isGenerating ? "1320px" : "auto" }}>
          <div className="flex justify-center   bg-white   pb-10 !break-before-page pageBreacking">
            <div
              className={` w-full  ${isGenerating ? " " : ""
                }`}
            >
              <div className={`flex items-center bg-blue-700 `}>
                <img
                  alt="Diverx image"
                  className="img h-16 w-16 border border-b-0 border-black bg-white p-1 "
                  src={Logobase64Image}
                />
                <div
                  className={`flex-grow text-center    text-white font-bold text-4xl ${isGenerating ? "pb-6" : ""
                    }`}
                >
                  <span
                    className={`text-2xl ${isGenerating ? " text-xl" : ""}`}
                  >
                    ABRIDGED
                  </span>{" "}
                  - CURRICULUM VITAE -{" "}
                  <span className={`text-2xl ${isGenerating ? " " : ""}`}>
                    of
                  </span>
                </div>
              </div>
              <table className={`w-full ${isGenerating
                  ? "border-t-[3px] border-t-black "
                  : ""
                  }  border-t border-t-black border-r border-r-black  `}>
                  <thead>
                   
                    <tr className="bg-gray-100">
                    <th
                        className={`  w-[30%] border border-black  text-black p-2 text-left ${isGenerating
                          ? "pb-4 py-0 "
                          : "mb-10  "
                          }`}
                      >
                        Name:
                      </th>
                      <th
                      colSpan={3}
                        className={`  w-[70%] border border-black  text-blue-700 p-2 text-left ${isGenerating
                          ? "pb-4 py-0 "
                          : "mb-10  "
                          }`}
                      >
                        {driverData?.name}
                      </th>
                    
                   
                    </tr>
                    <tr className="bg-gray-100">
                    <th
                        className={`  w-[30%] border border-black  text-black p-2 text-left ${isGenerating
                          ? "pb-4 py-0 "
                          : "mb-10  "
                          }`}
                      >
                        Position:
                      </th>
                      <th
                  
                        className={`  w-[50%] border border-black  text-blue-700 p-2 text-left ${isGenerating
                          ? "pb-4 py-0 "
                          : "mb-10  "
                          }`}
                      >
                        {driverData?.role}
                      </th>
                      <th
                   
                        className={`  w-[10%] border border-black  text-black p-2 text-left ${isGenerating
                          ? "pb-4 py-0 "
                          : "mb-10  "
                          }`}
                      >
                       Page/s:
                      </th>
                      <th
                    
                        className={`  w-[10%] border border-black  text-black p-2 text-left ${isGenerating
                          ? "pb-4 py-0 "
                          : "mb-10  "
                          }`}
                      >
                     Page 1

                      </th>
                    
                   
                    </tr>
                  </thead>
                </table>
            </div>
          </div>

          {/* Second section */}
          <div className="bg-white  mb-36 text-[14px]">
            <div className="w-full mx-auto  border-gray-300 ">
              <div className="flex justify-between items-start mb-6 py-5">
                <div>
                  <div className="flex">
                    <p className="text-md w-28   text-black pb-3">DATE OF BIRTH:</p>
                    <span className="font-normal text-black md:pl-24 ">
                      {dateOfBirth}
                    </span>
                  </div>
                  <div className="flex ">
                    <p className="text-md  w-28 text-black">AGE:</p>
                    <span className="font-normal text-black md:pl-24  ">
                      {" "}
                      {calculateAge(dateOfBirth)}
                    </span>
                  </div>
                  <div className="flex ">
                    <p className="text-md  w-28 text-black pt-3">NATIONALITY:</p>
                    <span className="font-normal text-black pt-3 md:pl-24 ">
                      {driverData?.Nationality}
                    </span>
                  </div>
                </div>
                <div>
                  <img
                    alt="Profile picture of a person"
                    className="border border-gray-300 w-36 h-36"
                    // src={driverData?.profilePhoto}
                    src={profileImageBase64}
                    width="100"
                    height="100"
                  />
                </div>
              </div>
              <div className="my-5 flex items-center justify-between ">
                <p className={`text-black ${isGenerating ? "pb-4 py-0" : ""}`}>
                  PASSPORT#:
                </p>
                <div
                  className={`border border-black py-1 w-96 md:ml-9 text-black px-2  ${isGenerating ? "pb-4 py-0" : "border-black h-8"
                    }`}
                >
                  {driverData?.PassportNo}
                </div>
                <p className={`text-black ${isGenerating ? "pb-4 py-0" : ""}`}>
                  EXPIRY#:
                </p>
                <div
                  className={`border border-black py-1 w-40 text-black px-2 ${isGenerating ? "pb-4 py-0" : "border-black h-8"
                    }`}
                >
                  {strDate}
                </div>
              </div>
              <div className="my-5 flex items-center justify-between ">
                <p
                  className={`text-black ${isGenerating ? "pb-4 py-0" : "border-black"
                    }`}
                >
                  SEAMAN’ BOOK #:
                </p>
                <div
                  className={`border border-black py-1 w-96 text-black px-2 pt-1 ${isGenerating ? "pb-4 py-0" : "h-8 border-black"
                    }`}
                >
                  {driverData?.SeamansBook}
                </div>
                <p className={`text-black ${isGenerating ? "pb-4 py-0" : ""}`}>
                  EXPIRY#:
                </p>
                <div
                  className={`border border-black py-1 w-40 text-black px-2 pt-1 ${isGenerating ? "pb-4 py-0" : "border-black h-8"
                    }`}
                >
                  {formattedDate}
                </div>
              </div>

              <div>
                <table className={`w-full ${isGenerating
                  ? "border-t-[3px] border-t-black "
                  : ""
                  }  border-t border-t-black border-r border-r-black  `}>
                  <thead>
                    <tr className="bg-blue-100">
                      <th
                        className={` border-l bg-blue-100 border-black text-black ${isGenerating
                          ? "pb-4 py-0 border-l  bg-blue-100 border-l-black  border-black "
                          : ""
                          }`}
                      >
                        DIVING QUALIFICATIONS
                      </th>
                    </tr>
                    <tr className="bg-gray-100">
                      <th
                        className={`  w-[30%] border border-black  text-black p-2 text-left ${isGenerating
                          ? "pb-4 py-0 "
                          : "mb-10  "
                          }`}
                      >
                        TYPE
                      </th>
                      <th
                        className={` w-[18%] border-t border-t-black   text-black p-2 text-left ${isGenerating
                          ? "pb-4 py-0 border-t  border-t-black "
                          : "  "
                          }`}
                      >
                        CARD #
                      </th>
                      <th
                        className={` w-[16%] border-black border-b border-b-black  border-t border-l text-black p-2 text-left ${isGenerating
                          ? "pb-4 py-0   border-b border-b-black border-t border-t-black border-l border-l-black "
                          : " "
                          }`}
                      >
                        ISSUED
                      </th>
                      <th
                        className={` w-[16%] border-t border-s  border-black text-black p-2 text-left ${isGenerating
                          ? "pb-4 py-0  border-t border-l border-l-black border-t-black "
                          : " "
                          }`}
                      >
                        EXPIRY
                      </th>
                      <th
                        className={` w-[20%] border-t border-l border-black  text-black p-2 text-left ${isGenerating
                          ? "pb-4 py-0 border-t border-l "
                          : " "
                          }`}
                      >
                        ORIGINAL VERIFIED &amp; SCANNED
                      </th>
                    </tr>
                  </thead>
                  <tbody>

                    <tr>
                      <td
                        className={`  w-[30%] border border-black  border-r border-r-black border-t border-t-black   text-black p-2 text-left ${isGenerating
                          ? "pb-4 py-0 "
                          : "mb-10  "
                          }`}
                      >
                        {driverData?.DivingQualificationType}
                      </td>
                      <td
                        className={` w-[18%] border border-black   text-black p-2 text-left ${isGenerating
                          ? "pb-4 py-0 border-t  border-t-black "
                          : "  "
                          }`}
                      >
                        {driverData?.DivingQualificationCardNo}
                      </td>
                      <td
                        className={` w-[16%] border   border-black text-black p-2 text-left ${isGenerating
                          ? "pb-4 py-0  border-t border-l border-l-black border-t-black "
                          : " "
                          }`}
                      >
                        {driverData?.DivingQualificationIssueDate ? formatDateForInput(driverData?.DivingQualificationIssueDate):'N/A'}

                      </td>
                      <td
                        className={` w-[16%] border border-black text-black p-2 text-left ${isGenerating
                          ? "pb-4 py-0  border-t border-l border-l-black border-t-black "
                          : " "
                          }`}
                      >
                        {driverData?.DivingTicketexpirydate ? formatDateForInput(driverData?.DivingTicketexpirydate):'N/A'}

                      </td>
                      <td
                        className={` w-[20%] border border-black  text-black p-2 text-left ${isGenerating
                          ? "pb-4 py-0 border-t border-l "
                          : " "
                          }`}
                      >
                        {driverData?.isScannedandVerified}
                      </td>
                    </tr>

                  </tbody>
                </table>
              </div>

              <div className="bg-white ">
                <div className=" mx-auto pt-10">
                  <div className="grid grid-cols-3 items-cente">
                    <div
                      className={`  text-black  ${isGenerating ? "pb-4 py-0" : ""
                        } `}
                    >
                      DIVING MEDICAL:
                    </div>
                    <table className={`w-full col-span-2 ${isGenerating
                      ? "border-t-[3px] border-t-black "
                      : ""
                      }  border-t border-t-black border-r border-r-black  `}>
                      <tbody>

                        <tr className="bg-white">
                          <td
                            className={`  w-[25%] border border-black  text-black px-2 text-left ${isGenerating
                              ? "pb-4 py-0 "
                              : "mb-10  "
                              }`}
                          >
                            FIT / UNFIT
                          </td>
                          <td
                            className={` w-[25%] border-t border-t-black   text-black p-2 text-left ${isGenerating
                              ? "pb-4 py-0 border-t  border-t-black "
                              : "  "
                              }`}
                          >
                            FIT
                          </td>
                          <td
                            className={` w-[25%] border-black border-b border-b-black  border-t border-l text-black p-2 text-left ${isGenerating
                              ? "pb-4 py-0   border-b border-b-black border-t border-t-black border-l border-l-black "
                              : " "
                              }`}
                          >
                            EXPIRY DATE:
                          </td>
                          <td
                            className={` w-[25%] border-t border-s  border-black text-black p-2 text-left ${isGenerating
                              ? "pb-4 py-0  border-t border-l border-l-black border-t-black "
                              : " "
                              }`}
                          >
                            {driverData?.DivingMedical?.expiryDate}
                          </td>
                        </tr>
                      </tbody>

                    </table>

                  </div>
                  <div className="grid grid-cols-3 items-cente">
                    <div
                      className={`text-black ${isGenerating ? "pb-4 py-0" : ""
                        }`}
                    >
                      IMCA DOCTOR'S NAME:
                    </div>
                    <table className={`w-full col-span-2 ${isGenerating
                      ? "border-t-[3px] border-t-black "
                      : ""
                      }  border-t border-t-black border-r border-r-black  `}>
                      <tbody>

                        <tr className="bg-white">
                          <td colspan="2"
                            className={`  w-[50%] border border-black  text-black px-2 text-left ${isGenerating
                              ? "pb-4 py-0 "
                              : "mb-10  "
                              }`}
                          >
                            {driverData?.DivingMedical?.doctorName}
                          </td>

                          <td
                            className={` w-[25%] border-black border-b border-b-black  border-t border-l text-black p-2 text-left ${isGenerating
                              ? "pb-4 py-0   border-b border-b-black border-t border-t-black border-l border-l-black "
                              : " "
                              }`}
                          >
                            COUNTRY
                          </td>
                          <td
                            className={` w-[25%] border-t border-s  border-black text-black p-2 text-left ${isGenerating
                              ? "pb-4 py-0  border-t border-l border-l-black border-t-black "
                              : " "
                              }`}
                          >
                            {formattedCountryName}
                          </td>
                        </tr>
                      </tbody>
                    </table>

                  </div>

                  <div className="mt-5 w-full ">
                    <div className="grid grid-cols-3 items-center">
                      <p
                        className={`text-black ${isGenerating ? "pb-4 py-0" : ""
                          }`}
                      >
                        OFFSHORE MEDICAL:
                      </p>

                      <table className={`w-full col-span-2 ${isGenerating
                        ? "border-t-[3px] border-t-black "
                        : ""
                        }  border-t border-t-black border-r border-r-black  `}>
                        <tbody>

                          <tr className="bg-white">
                            <td
                              className={`  w-[25%] border border-black  text-black px-2 text-left ${isGenerating
                                ? "pb-4 py-0 "
                                : "mb-10  "
                                }`}
                            >
                              FIT / UNFIT
                            </td>
                            <td
                              className={` w-[25%] border-t border-t-black   text-black p-2 text-left ${isGenerating
                                ? "pb-4 py-0 border-t  border-t-black "
                                : "  "
                                }`}
                            >
                            </td>
                            <td
                              className={` w-[25%] border-black border-b border-b-black  border-t border-l text-black p-2 text-left ${isGenerating
                                ? "pb-4 py-0   border-b border-b-black border-t border-t-black border-l border-l-black "
                                : " "
                                }`}
                            >
                              EXPIRY
                            </td>
                            <td
                              className={` w-[25%] border-t border-s  border-black text-black p-2 text-left ${isGenerating
                                ? "pb-4 py-0  border-t border-l border-l-black border-t-black "
                                : " "
                                }`}
                            >
                              {offDate}
                            </td>
                          </tr>
                        </tbody>

                      </table>


                    </div>

                    <div className=" pb-4 space-y-4 mb-6 mt-5">

                      <div className="grid grid-cols-3 items-center">
                        <div className="col-span-1 text-black">
                          <p className={`${isGenerating ? "pb-4 py-0" : ""}`}>
                            T / BOSIET – OPITO#:
                          </p>
                          <p
                            className={`mt-4 ${isGenerating ? "pb-4 py-0 text-black" : ""
                              }`}
                          >
                            INSTITUTION:
                          </p>
                        </div>
                        <table className={`w-full col-span-2 ${isGenerating
                          ? "border-t-[3px] border-t-black "
                          : ""
                          }  border-t border-t-black border-r border-r-black  `}>
                          <tbody>

                            <tr className="bg-white">
                              <td colspan="2"
                                className={`  w-[50%] border border-black  text-black px-2 text-left ${isGenerating
                                  ? "pb-4 py-0 "
                                  : "mb-10  "
                                  }`}
                              >
                                {driverData?.BositDetails?.BOSIETOpitoNo}
                              </td>

                              <td
                                className={` w-[25%] border-black border-b border-b-black  border-t border-l text-black p-2 text-left ${isGenerating
                                  ? "pb-4 py-0   border-b border-b-black border-t border-t-black border-l border-l-black "
                                  : " "
                                  }`}
                              >
                                EXPIRY:
                              </td>
                              <td
                                className={` w-[25%] border-t border-s  border-black text-black p-2 text-left ${isGenerating
                                  ? "pb-4 py-0  border-t border-l border-l-black border-t-black "
                                  : " "
                                  }`}
                              >
                                {driverData?.BositDetails?.BositexpiryDate}
                              </td>
                            </tr>
                            <tr className="bg-white">
                              <td colspan="2"
                                className={`  w-[50%] border border-black  text-black px-2 text-left ${isGenerating
                                  ? "pb-4 py-0 "
                                  : "mb-10  "
                                  }`}
                              >

                              </td>

                              <td
                                className={` w-[25%] border-black border-b border-b-black  border-t border-l text-black p-2 text-left ${isGenerating
                                  ? "pb-4 py-0   border-b border-b-black border-t border-t-black border-l border-l-black "
                                  : " "
                                  }`}
                              >
                                CERT No:
                              </td>
                              <td
                                className={` w-[25%] border-t border-s  border-black text-black p-2 text-left ${isGenerating
                                  ? "pb-4 py-0  border-t border-l border-l-black border-t-black "
                                  : " "
                                  }`}
                              >
                                {driverData?.BositDetails?.BositCERTNo}
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      {/* H2S Section */}

                      <div className="grid grid-cols-3 items-center">
                        <div className="col-span-1 text-black">
                          <p className={`${isGenerating ? "pb-4 py-0" : ""}`}>
                            H2S - OPITO#:
                          </p>
                          <p
                            className={`mt-4 ${isGenerating ? "pb-4 py-0 text-black" : ""
                              }`}
                          >
                            INSTITUTION:
                          </p>
                        </div>
                        <table className={`w-full col-span-2 ${isGenerating
                          ? "border-t-[3px] border-t-black "
                          : ""
                          }  border-t border-t-black border-r border-r-black  `}>
                          <tbody>

                            <tr className="bg-white">
                              <td colspan="2"
                                className={`  w-[50%] border border-black  text-black px-2 text-left ${isGenerating
                                  ? "pb-4 py-0 "
                                  : "mb-10  "
                                  }`}
                              >
                                {driverData?.H2SDetails?.H2SOpitoNO}
                              </td>

                              <td
                                className={` w-[25%] border-black border-b border-b-black  border-t border-l text-black p-2 text-left ${isGenerating
                                  ? "pb-4 py-0   border-b border-b-black border-t border-t-black border-l border-l-black "
                                  : " "
                                  }`}
                              >
                                EXPIRY:
                              </td>
                              <td
                                className={` w-[25%] border-t border-s  border-black text-black p-2 text-left ${isGenerating
                                  ? "pb-4 py-0  border-t border-l border-l-black border-t-black "
                                  : " "
                                  }`}
                              >
                                {driverData?.H2SDetails?.H2SexpiryDate}
                              </td>
                            </tr>
                            <tr className="bg-white">
                              <td colspan="2"
                                className={`  w-[50%] border border-black  text-black px-2 text-left ${isGenerating
                                  ? "pb-4 py-0 "
                                  : "mb-10  "
                                  }`}
                              >

                              </td>

                              <td
                                className={` w-[25%] border-black border-b border-b-black  border-t border-l text-black p-2 text-left ${isGenerating
                                  ? "pb-4 py-0   border-b border-b-black border-t border-t-black border-l border-l-black "
                                  : " "
                                  }`}
                              >
                                CERT No:
                              </td>
                              <td
                                className={` w-[25%] border-t border-s  border-black text-black p-2 text-left ${isGenerating
                                  ? "pb-4 py-0  border-t border-l border-l-black border-t-black "
                                  : " "
                                  }`}
                              >
                                {driverData?.H2SDetails?.H2SCERTNo}
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      {/* Induction Section */}
                      <div>
                        <table className={`w-full ${isGenerating
                          ? "border-t-[3px] border-t-black "
                          : ""
                          }  border-t border-t-black border-r border-r-black  `}>
                          <tbody>

                            <tr className="bg-blue-100">
                              <td
                                className={`  w-[17%] border border-black  text-black p-2 text-left ${isGenerating
                                  ? "pb-4 py-0 "
                                  : "mb-10  "
                                  }`}
                              >
                                ADMA INDUCTION
                              </td>
                              <td
                                className={` w-[17%] border-t border-t-black   text-black p-2 text-left ${isGenerating
                                  ? "pb-4 py-0 border-t  border-t-black "
                                  : "  "
                                  }`}
                              >

                              </td>
                              <td
                                className={` w-[17%] border-black border-b border-b-black  border-t border-l text-black p-2 text-left ${isGenerating
                                  ? "pb-4 py-0   border-b border-b-black border-t border-t-black border-l border-l-black "
                                  : " "
                                  }`}
                              >
                                OPTIMA#:
                              </td>
                              <td
                                className={` w-[17%] border-t border-s  border-black text-black p-2 text-left ${isGenerating
                                  ? "pb-4 py-0  border-t border-l border-l-black border-t-black "
                                  : " "
                                  }`}
                              >

                              </td>
                              <td
                                className={` w-[16%] border-t border-l border-black  text-black p-2 text-left ${isGenerating
                                  ? "pb-4 py-0 border-t border-l "
                                  : " "
                                  }`}
                              >
                                EXPIRY
                              </td>
                              <td
                                className={` w-[16%] border-t border-l border-black  text-black p-2 text-left ${isGenerating
                                  ? "pb-4 py-0 border-t border-l "
                                  : " "
                                  }`}
                              >
                                {dateOfOptima}
                              </td>
                            </tr>
                            <tr className="bg-white">
                              <td
                                className={`  w-[17%] border border-black  text-black p-2 text-left ${isGenerating
                                  ? "pb-4 py-0 "
                                  : "mb-10  "
                                  }`}
                              >
                                ZADCO INDUCTION
                              </td>
                              <td
                                className={` w-[17%] border-t border-t-black   text-black p-2 text-left ${isGenerating
                                  ? "pb-4 py-0 border-t  border-t-black "
                                  : "  "
                                  }`}
                              >

                              </td>
                              <td
                                className={` w-[17%] border-black border-b border-b-black  border-t border-l text-black p-2 text-left ${isGenerating
                                  ? "pb-4 py-0   border-b border-b-black border-t border-t-black border-l border-l-black "
                                  : " "
                                  }`}
                              >
                                TRAVEL CARD#:
                              </td>
                              <td
                                className={` w-[17%] border-t border-s  border-black text-black p-2 text-left ${isGenerating
                                  ? "pb-4 py-0  border-t border-l border-l-black border-t-black "
                                  : " "
                                  }`}
                              >

                              </td>
                              <td
                                className={` w-[16%] border-t border-l border-black  text-black p-2 text-left ${isGenerating
                                  ? "pb-4 py-0 border-t border-l "
                                  : " "
                                  }`}
                              >
                                EXPIRY
                              </td>
                              <td
                                className={` w-[16%] border-t border-l border-black  text-black p-2 text-left ${isGenerating
                                  ? "pb-4 py-0 border-t border-l "
                                  : " "
                                  }`}
                              >
                              </td>
                            </tr>
                          </tbody>

                        </table>
                      </div>
                      {/* <div className="grid grid-cols-4 pt-5 items-center">
                        <div
                          className={`bg-blue-100 border-t  min-h-full border-l border-r border-black text-black py-1  flex items-center justify-center ${isGenerating ? "pb-4 py-0" : ""
                            }`}
                        >
                          ADMA INDUCTION
                        </div>
                        <div
                          className={`border-r border-t  border-black bg-blue-100 min-h-full ${isGenerating ? "pb-4 h-11 py-0" : ""
                            }`}
                        ></div>
                        <div
                          className={` min-h-full border-t border-black py-1  bg-blue-100 text-black text-end pt-1   ${isGenerating ? "pb-4 py-0" : ""
                            }`}
                        >
                          OPTIMA#:
                        </div>
                        <div
                          className={`min-h-full border-t border-l py-1 border-r border-black  bg-blue-100  text-center pt-1 text-black ${isGenerating ? "pb-4 h-11 py-0" : "h-9"
                            }`}
                        >
                          {dateOfOptima}
                        </div>
                        <div
                          className={`min-h-full border-l py-1 border-t  border-b  border-black bg-gray-100 text-center  text-black   ${isGenerating ? "pb-4 py-0" : ""
                            }`}
                        >
                          ZADCO INDUCTION
                        </div>
                        <div
                          className={` min-h-full bg-gray-100 text-black border border-black  h- py-4 flex items-center justify-center ${isGenerating ? "pb-4 h-11 py-0" : ""
                            }`}
                        ></div>
                        <div
                          className={` min-h-full border- border-t py-1 border-b bg-gray-100 border-black   text-end pt-1 text-black ${isGenerating ? "pb-4 py-0" : ""
                            }`}
                        >
                          TRAVEL CARD#:
                        </div>
                        <div
                          className={` min-h-full border border-black py-1 bg-gray-100  text-black  text-center pt-1 ${isGenerating ? "pb-4 py-0" : ""
                            }`}
                        >
                          EXPIRY:
                        </div>
                      </div> */}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        

        </div>
        <div
            className={`!break-before-page w-full pageBreacking ${isGenerating ? " " : ""
              }`}
            style={{ minHeight: isGenerating ? "1265" : "auto" }}
          >
            {/* <div className="flex justify-center bg-white pb-20  ">
              <div
                className={`border border-black w-[80%] ${isGenerating ? "h-[200px]" : ""
                  }`}
              >
                <div className="flex items-center bg-blue-700">
                  <img
                    alt="Diverx logo "
                    className="h-16 w-16 p-1 border-r border-black bg-white"
                    src={Logobase64Image}
                  />
                  <div
                    className={`flex-grow text-center bg-blue-700 text-white font-bold text-4xl ${isGenerating ? "pb-6" : "-translate-y-0 "
                      }`}
                  >
                    <span className="text-xl">ABRIDGED</span> - CURRICULUM VITAE -  <span className="text-xl">of</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 border-t border-black">
                  <div
                    className={`${isGenerating ? "pb-6" : ""
                      } col-span-1 border-r border-black   text-center text-2xl  text-black font-bold p-1`}
                  >
                    Name:
                  </div>
                  <div
                    className={` ${isGenerating ? "pb-6" : ""
                      } col-span-2 p-1  uppercase   text-blue-700 font-bold text-3xl`}
                  >
                    {driverData?.name}
                  </div>
                </div>
                <div className="flex border-t border-black">
                  <div
                    className={`${isGenerating ? "pb-5" : ""
                      } col-span-1 border-r md:w-[292px] lg:w-[33.3%] border-black text-center text-2xl  text-black font-bold p-1`}
                  >
                    Position:
                  </div>
                  <div
                    className={`${isGenerating ? "pb-6" : ""
                      } col-span-1 p-1 pr-20 text-blue-700 text-3xl font-bold`}
                  >
                    D.M.T / AIR DIVER
                  </div>
                  <div
                    className={`${isGenerating ? "pb-7" : ""
                      } col-span-1 border-l px-6 border-black text-black font-semibold text-right  p-2`}
                  >
                    Page/s:
                  </div>
                  <div
                    className={`${isGenerating ? "pb-7" : ""
                      } col-span-1 pl-10 border-l border-black text-black font-semibold text-right  p-2`}
                  >
                    Page {pageIndex + 1}
                  </div>
                </div>
              </div>
            </div> */}

            
            <div className="bg-white  h-full">
              <div className="overflow-x-auto">
                <p
                  className={`text-black font-semibold   ${isGenerating ? "pb-6" : ""
                    }  underline`}
                >
                  EXPERIENCE – WORK HISTORY:{" "}
                </p>
                <table className="w-full bg-white border mx-auto border-gray-300">
                  <thead>
                    <tr>
                      <th
                        className={`${isGenerating ? "pb-6" : "py-2"
                          }  border-t border-l border-b  border-b-black  border-l-black border-t-black  text-black`}
                      >
                        DATES
                      </th>
                      <th
                        className={`${isGenerating ? "pb-6" : "py-2"
                          }  border-t border-l border-b  border-b-black  border-l-black border-t-black  text-black`}
                      >
                        CONTRACTOR
                      </th>
                      <th
                        className={`${isGenerating ? "pb-6" : "py-2"
                          }  border-t border-l border-b  border-b-black  border-l-black border-t-black  text-black`}
                      >
                        CLIENT
                      </th>
                      <th
                        className={`${isGenerating ? "pb-6" : "py-2"
                          }  border-t border-l border-b  border-b-black  border-l-black border-t-black  text-black`}
                      >
                        POSITION
                      </th>
                      <th
                        className={`${isGenerating ? "pb-6" : "py-2"
                          }   border-t border-l border-b  border-b-black  border-l-black border-t-black text-black`}
                      >
                        VESSEL / BARGE
                      </th>
                      <th
                        className={`${isGenerating ? "pb-6" : "py-2"
                          }  border-t border-l border-b  border-b-black  border-l-black border-t-black border-r border-r-black text-black`}
                      >
                        TASK / JOB
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {workExperience.map((experience, index) => (
                      <tr key={index}>
                        <td className={`${isGenerating ? "pb-6" : "py-2"} px-2 py-2  text-black` }>
                          {formatDateForInput(experience.workigstartdate)} To {" "}
                          {formatDateForInput(experience.workigenddate)}
                        </td>
                        <td className={`${isGenerating ? "pb-6" : "py-2"} px-2 py-2  text-black` }>
                          {experience.contractor}
                        </td>
                        <td className={`${isGenerating ? "pb-6" : "py-2"} px-2 py-2  text-black` }>
                          {experience.client}
                        </td>
                        <td className={`${isGenerating ? "pb-6" : "py-2"} px-2 py-2  text-black` }>
                          {experience.position}
                        </td>
                        <td className={`${isGenerating ? "pb-6" : "py-2"} px-2 py-2  text-black` }>
                          {experience.barge}
                        </td>
                        <td className={`${isGenerating ? "pb-6" : "py-2"} px-2 py-2  text-black` }>
                          {experience.task}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
      </div>
      <div
        className={`flex justify-center px-24 mt-5 pb-32 ${isGenerating ? "hidden" : "block"
          }`}
      >
        <button
          onClick={handleDownloadPdf}
          className="text-white bg-black w-36 py-3 mr-4 rounded-lg">
          Download PDF
        </button>

        {/* <button
            onClick={handleDownloadWord}
            className="text-white bg-blue-700 w-36 py-2 rounded-lg"
          >
            Download Word
          </button> */}
      </div>

      <div className="bg-white w-full h-full overflow-scroll pb-32">
        <h1 className="text-center m-2 p-1 text-2xl font-bold text-black"> All important Document</h1>
        <div className="flex flex-wrap justify-center space-x-2 p-4">
          <div className="flex flex-wrap w-full text-center mb-2">
            {[
              { label: "CV", data: driverData.CV },
              { label: "Visa", data: driverData.Visa },
              { label: "DivingTicket", data: driverData.DivingTicket },
              { label: "Passport", data: driverData.Passport },
              { label: "BOSIET", data: driverData.BOSIET },
              { label: "DivingCertificate", data: driverData.DivingCertificate },
              { label: "DIVEMEDICAL", data: driverData.DIVEMEDICAL },
              { label: "BOATOPERATOR", data: driverData.BOATOPERATOR },
              { label: "H2S", data: driverData.H2S },
              { label: "EmiratesID", data: driverData.EmiratesID },
              { label: "FRC", data: driverData.FRC },
              { label: "RiggingAndSlinging", data: driverData.RiggingAndSlinging },
            ].map((item, index) => (
              <div key={index} className="flex flex-col items-center w-48 mb-4">
                <p className="font-bold text-[18px] mb-2 mt-2 text-black">{item.label}</p>
                {item.data ? (
                  <button
                    onClick={() => handleDownload(item.data)}
                    className="inline-flex items-center px-3 py-2 text-normal font-medium text-white bg-black rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </button>
                ) : (
                  <p className="text-black text-[17px] w-[60%]">Not available</p>
                )}
              </div>
            ))}
          </div>
        </div>

        <h1 className="text-center m-2 p-1 text-2xl font-bold text-black">All Experience Certificate </h1>
        <div className="flex flex-wrap justify-center space-x-4 p-4">
          {experience.length > 0 ? (
            experience.map((document, id) => (
              <div key={id} className="flex-shrink-0 w-48 text-center mb-4">
                <img
                  src={document.url}
                  alt={document.altText}
                  className="w-48 h-48 object-cover rounded-lg"
                  width="200"
                  height="200"
                />
                <p className="font-bold text-sm mb-2 mt-4">{document.name}</p>
                <button
                  onClick={() => handleDownload(document.url, document.name)}
                  className="inline-flex items-center px-3 py-2 text-sm font-medium text-white bg-black rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </button>
              </div>
            ))
          ) : (
            <div className="text-center py-8 w-full">
              <p className="text-black text-lg">No documents available</p>
            </div>
          )}
        </div>

        <h1 className=" text-center m-2 p-1 text-2xl font-bold text-black">All Achievements/Appreciations</h1>
        <div className="flex flex-wrap justify-center space-x-4 p-4">
          {documents.length > 0 ? (
            documents.map((document, id) => (
              <div key={id} className="flex-shrink-0 w-48 text-center mb-4">
                <img
                  src={document.url}
                  alt={document.altText}
                  className="w-48 h-48 object-cover rounded-lg"
                  width="200"
                  height="200"
                />
                <p className="font-bold text-sm mb-2 mt-4">{document.name}</p>
                <button
                  onClick={() => handleDownload(document.url, document.name)}
                  className="inline-flex items-center px-3 py-2 text-sm font-medium text-white bg-black rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </button>
              </div>
            ))
          ) : (
            <div className="text-center py-8 w-full">
              <p className="text-black text-lg">No documents available</p>
            </div>
          )}
        </div>


      </div>
    </ div>
  );
}

export default isAuth(DownloadPdf);
