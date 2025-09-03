import { useEffect } from 'react';
import { MdFileUpload, MdHeight } from "react-icons/md";
import isAuth from '@/components/isAuth';
import Compressor from 'compressorjs';
import { Api, ApiFormData } from '@/services/service2';
import { FaPlus } from "react-icons/fa";
import { useRouter } from 'next/router';
import React, { useState, useRef, useMemo } from 'react';
import { SlCalender } from "react-icons/sl";
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import { CountryDropdown } from 'react-country-region-selector';
import Swal from "sweetalert2";

const NewDiver = (props) => {
    const router = useRouter();
    const fileInputRefs = useRef([]);
    const [isdiverx, setIsdiverx] = useState(false);
    const [isCurrentlyWorking, setIsCurrentlyWorking] = useState(false)

    const [isEdit, setIsEdit] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [workingstartdate, setworkingstartdate] = useState(new Date());
    const [workingDays, setWorkingDays] = useState([{
        startworkingdate: '',
        endworkingdate: ''
    }]);

    const handleInputChange7 = (index, field, value) => {
        const newWorkingDays = [...workingDays];
        newWorkingDays[index][field] = value;
        setWorkingDays(newWorkingDays);
    };

    const addMoreFields = () => {
        setWorkingDays([...workingDays, { startDate: '', endDate: '' }]);
    };


    const changeHandler = (field, countryCode) => {
        if (field === 'Nationality') {
            handleInputChange('Nationality', countryCode);
        } else if (field === 'location') {

            handleInputChange('location', countryCode);
        } else if (field === 'CourntryName') {

            handleInputChange3('CourntryName', countryCode);
        }
    };

    const vacationStartDateRef = useRef(null);
    const returnDateRef = useRef(null);

    const handleIconClick = (ref) => {

        if (imageData.startJobSupportingDoc) {
            if (ref.current) {
                ref.current.showPicker();
            }
        } else {
            // Show toast message if no document is uploaded
            props.toaster({
                type: "error",
                message: "Please upload the supporting document.",
            });
        }
    };

    const [formData, setFormData] = useState({
        name: '',
        role: '',
        badgeNo: '',
        email: '',
        Homecontact: '',
        WorkSitecontact: '',
        location: 'India',
        emiratesIdExpiry: '',
        passportExpiry: '',
        vacationdate: '',
        ReturnDate: '',
        DOB: '',
        Nationality: 'India',
        PassportNo: '',
        OPTIMAPassExpiry: '',
        VantageNo: '',
        SupervisorTicketNo: '',
        DiverTicketNo: '',
        DMTTicketNo: '',
        DivingQualificationType:'',
        DivingQualificationIssueDate:'',
        DivingQualificationCardNo:'',
    });
    const handleInputChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const [divingMedicaldetail, setDivingMedicaldetail] = useState({
        CourntryName: "India",
        doctorName: "Dr. ",
        expiryDate: "",
        url: "",
    });

    const handleInputChange3 = (field, value) => {
        setDivingMedicaldetail(prevQualification => ({
            ...prevQualification,
            [field]: value
        }));
    };

    const [bositdetail, setbositdetail] = useState({
        BositCERTNo: "",
        BositexpiryDate: "",
        BOSIETOpitoNo: "",
        url: "",
    });
    const handleInputChange4 = (field, value) => {
        setbositdetail(prevQualification => ({
            ...prevQualification,
            [field]: value
        }));
    };

    const [H2Sdetail, setH2Sdetail] = useState({
        H2SCERTNo: "",
        H2SexpiryDate: "",
        H2SOpitoNO: '',
        url: ""
    });

    const handleInputChange5 = (field, value) => {
        setH2Sdetail(prevQualification => ({
            ...prevQualification,
            [field]: value
        }));
    };

    const [documentdetails, setDocumentdetails] = useState({
        SeamansBook: "",
        SeamansbookexpiryDate: "",
        SupervisorTicket: "",
        SupervisorTicketexpiryDate: "",
        DivingTicketexpirydate: "",
        Cicpapassexpirydate: "",
        Offshoremedicalexpirydate: "",
        //add three
        RiggingAndSlingingExpiryDate: "",
        FRCexpirydate: "",
        BoatoperatorCertexpiry: "",
        DMTcertificateExpiryDate: "",
        isDivingTicketNA: false,
        isSupervisorTicketNA: false
    });

    const handleInputChange6 = (field, value) => {
        if (field === 'isDivingTicketNA') {
            setDocumentdetails(prevState => ({
                ...prevState,
                [field]: value,
                DivingTicketexpirydate: value ? null : prevState.DivingTicketexpirydate
            }));
        } else if (field === 'isSupervisorTicketNA') {
            setDocumentdetails(prevState => ({
                ...prevState,
                [field]: value,
                SupervisorTicketexpiryDate: value ? null : prevState.SupervisorTicketexpiryDate
            }));
        } else {
            setDocumentdetails(prevState => ({
                ...prevState,
                [field]: value
            }));
        }
    };


    const [profilePhoto, setProfilePhoto] = useState('');

    const [documentImages, setDocumentImages] = useState([
        { name: 'Document-1', url: '' }
    ]);

    const addMoreDocuments = () => {
        setDocumentImages(prev => [
            ...prev,
            { name: `Document-${prev.length + 1}`, url: '' }
        ]);
    };
    const [experience, setExperience] = useState([
        { name: 'Experience-1', url: '' }
    ]);

    const addMoreExperience = () => {
        setExperience(prev => [
            ...prev,
            { name: `Experience-${prev.length + 1}`, url: '' }
        ]);
    };

    const [isAdmin, setIsAdmin] = useState(false)

    useEffect(() => {
        if (router?.query?.id) {
            setIsEdit(true);
            getDriverById();
        }
        const userDetail = localStorage.getItem("userDetail");
        if (userDetail) {
            const user = JSON.parse(userDetail);
            console.log("=>-------", user)
            setIsdiverx(user?.type === 'DIVER');
            setIsCurrentlyWorking(user?.iscurrentlyworking);
            setIsAdmin(user?.type === 'ADMIN')
        }
    }, [router?.query?.id]);

    const formatDateForInput = (isoString) => {
        if (!isoString) return '';
        return new Date(isoString).toISOString().split('T')[0];
    };
    const [imageData, setImageData] = useState({
        Visa: "",
        CV: "",
        DivingTicket: "",
        Passport: "",
        BOSIET: "",
        DivingCertificate: "",
        DIVEMEDICAL: "",
        BOATOPERATOR: "",
        H2S: "",
        EmiratesID: "",
        FRC: "",
        RiggingAndSlinging: "",
        SupervisorTicketupload: "",
        DMTcertificate: "",
        Seamansbookupload: "",
        startJobSupportingDoc: ""
    });

    const calculateWorkingDays = (startDate) => {
        const endDate = new Date(); 
        const start = new Date(startDate);
        let totalWorkingDays;
        if (start <= endDate) {
            const timeDiff = endDate.getTime() - start.getTime();
            totalWorkingDays = Math.ceil(timeDiff / (1000 * 3600 * 24));
        }
        return totalWorkingDays;
    };

    const [profileData, setProfileData] = useState('')

    const calculateDays = (employee) => {
        const workingDays = employee.workingdays || [];
        let totalWorkingDaysinslot = 0;
        let totalVacationDays = 0;
        let allWorkingDaysInYear = 0;
    
        const currentDate = new Date();
    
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
        }
    
       
        if (employee.workdate) {
            const workStartDate = new Date(employee.workdate);
            if (workStartDate <= currentDate) {
                const timeDiff = currentDate.getTime() - workStartDate.getTime();
                const additionalDays = Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1; // Include today
                totalWorkingDaysinslot += additionalDays;
            }
        }
    
        allWorkingDaysInYear = totalWorkingDaysinslot;
    
        // Check for vacation days
        if (employee.vacationdate) {
            const vacationStartDate = new Date(employee.vacationdate);
            if (vacationStartDate <= currentDate) {
                const timeDiff = currentDate.getTime() - vacationStartDate.getTime();
                totalVacationDays = Math.ceil(timeDiff / (1000 * 3600 * 24));
            }
        }
    
        return { totalVacationDays, allWorkingDaysInYear };
    };

    const { totalVacationDays, allWorkingDaysInYear } = calculateDays(profileData);

    const [totalWorkingDays, setTotalWorkingDays] = useState(null);
    const [diverId, setDiverId] = useState('')
    const [workingdate, setWorkingdate] = useState('')
    const [vacationDate, setVacationDate] = useState('')

    const getDriverById = async () => {
        try {
            props.loader(true);

            if (!router.query.id) {
                console.error("Driver ID is not defined");
                props.loader(false);
                return;
            }
            const res = await Api("get", `api/get-driver/${router.query.id}`, null, router);
            if (res.status) {
                const driverData = res.data;
                console.log("checked", res.data);
                setProfileData(res.data)
                setIsCurrentlyWorking(driverData.iscurrentlyworking);
                setDiverId(router.query.id);
                setTotalWorkingDays(calculateWorkingDays(driverData.workigdate));

                setWorkingdate(driverData.workigdate)
                setVacationDate(driverData.vacationdate)

                setFormData({
                    name: driverData.name || '',
                    role: driverData.role || '',
                    badgeNo: driverData.badgeNo || '',
                    email: driverData.email || '',
                    Homecontact: driverData.Homecontact || '',
                    DiverTicketNo: driverData.DiverTicketNo || "",
                    WorkSitecontact: driverData.WorkSitecontact || '',
                    location: driverData.location || '',
                    emiratesIdExpiry: formatDateForInput(driverData.emiratesIdExpiry) || '',
                    passportExpiry: formatDateForInput(driverData.passportExpiry) || '',
                    DOB: formatDateForInput(driverData.DOB) || '',
                    Age: driverData.Age || '',
                    Nationality: driverData.Nationality || '',
                    PassportNo: driverData.PassportNo || '',
                    VantageNo: driverData.VantageNo || '',
                    SupervisorTicketNo: driverData.SupervisorTicketNo || '',
                    OPTIMAPassExpiry: formatDateForInput(driverData.OPTIMAPassExpiry) || '',
                    ReturnDate: formatDateForInput(driverData.ReturnDate) || '',
                    DMTTicketNo: driverData.DMTTicketNo || '',
                    DivingQualificationCardNo:driverData.DivingQualificationCardNo || '',
                    DivingQualificationIssueDate: formatDateForInput(driverData.DivingQualificationIssueDate) || '',
                    DivingQualificationType:driverData.DivingQualificationType || '',
                });
                setProfilePhoto(driverData.profilePhoto || '');

                setDocumentdetails({
                    SeamansBook: driverData.SeamansBook || "",
                    SeamansbookexpiryDate: formatDateForInput(driverData.SeamansbookexpiryDate) || "",
                    SupervisorTicket: driverData.SupervisorTicket || "",
                    SupervisorTicketexpiryDate: formatDateForInput(driverData.SupervisorTicketexpiryDate) || "",
                    DivingTicketexpirydate: formatDateForInput(driverData.DivingTicketexpirydate) || "",
                    Cicpapassexpirydate: formatDateForInput(driverData.Cicpapassexpirydate) || "",
                    Offshoremedicalexpirydate: formatDateForInput(driverData.Offshoremedicalexpirydate) || "",
                    RiggingAndSlingingExpiryDate: formatDateForInput(driverData.RiggingAndSlingingExpiryDate) || "",
                    FRCexpirydate: formatDateForInput(driverData.FRCexpirydate) || "",
                    BoatoperatorCertexpiry: formatDateForInput(driverData.BoatoperatorCertexpiry) || "",
                    DMTcertificateExpiryDate: formatDateForInput(driverData.DMTcertificateExpiryDate),

                })


                if (driverData.DivingMedical) {
                    setDivingMedicaldetail({
                        doctorName: driverData.DivingMedical.doctorName || '',
                        CourntryName: driverData.DivingMedical.CourntryName,
                        expiryDate: formatDateForInput(driverData.DivingMedical.expiryDate) || ''
                    });
                }

                if (driverData.BositDetails) {
                    setbositdetail({
                        BositCERTNo: driverData.BositDetails.BositCERTNo || '',
                        BOSIETOpitoNo: driverData.BositDetails.BOSIETOpitoNo || '',
                        BositexpiryDate: formatDateForInput(driverData.BositDetails.BositexpiryDate) || ''

                    });
                }

                if (driverData.H2SDetails) {
                    setH2Sdetail({
                        H2SCERTNo: driverData.H2SDetails.H2SCERTNo || '',
                        H2SOpitoNO: driverData.H2SDetails.H2SOpitoNO || '',
                        H2SexpiryDate: formatDateForInput(driverData.H2SDetails.H2SexpiryDate) || ''
                    });
                }


                setImageData({
                    Visa: driverData.Visa || "",
                    CV: driverData.CV || "",
                    DivingTicket: driverData.DivingTicket || "",
                    Passport: driverData.Passport || "",
                    BOSIET: driverData.BOSIET || "",
                    DivingCertificate: driverData.DivingCertificate || "",
                    DIVEMEDICAL: driverData.DIVEMEDICAL || "",
                    BOATOPERATOR: driverData.BOATOPERATOR || "",
                    H2S: driverData.H2S || "",
                    EmiratesID: driverData.EmiratesID || "",
                    FRC: driverData.FRC || "",
                    RiggingAndSlinging: driverData.RiggingAndSlinging || "",
                    SupervisorTicketupload: driverData.SupervisorTicketupload || "",
                    DMTcertificate: driverData.DMTcertificate || "",
                    Seamansbookupload: driverData.Seamansbookupload || "",
                    startJobSupportingDoc: driverData.startJobSupportingDoc || "",
                });

                setWorkingDays(
                    driverData.workingdays.map(day => ({
                        startworkingdate: formatDateForInput(day.startworkingdate) || "",
                        endworkingdate: formatDateForInput(day.endworkingdate) || ""
                    }))
                );



                if (driverData.Alldocuments && Array.isArray(driverData.Alldocuments)) {
                    setDocumentImages(driverData.Alldocuments);
                }

                if (driverData.AllExperience && Array.isArray(driverData.AllExperience)) {
                    setExperience(driverData.AllExperience);
                }

            }
            props.loader(false);
        } catch (err) {
            props.loader(false);
            props.toaster({ type: "error", message: err?.message || "Error fetching driver details" });
        }
    };

    const handleFileChange = (event, field) => {
        const file = event.target.files[0];
        if (!file) return;

        const fileSizeInMb = file.size / (1024 * 1024);
        if (fileSizeInMb > 3) {
            props.toaster({
                type: "error",
                message: "Too large file. Please upload a smaller image.",
            });
            return;
        }

        console.log("", file);


        const isImage = file.type.startsWith('image/');
        const isDocument = [
            'application/pdf',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        ].includes(file.type);

        const data = new FormData();


        const syntheticEvent = {
            target: {
                id: field === 'DivingCertificate' ? 'divingCertificateInput' : event.target.id || ''
            }
        };

        if (isImage) {
            // If the file is an image, compress it
            new Compressor(file, {
                quality: 0.6,
                success: (compressedResult) => {
                    data.append("file", compressedResult);
                    uploadFile(data, syntheticEvent, field);
                },
                error: (err) => {
                    props.loader(false);
                    props.toaster({ type: "error", message: err.message });
                }
            });
        } else if (isDocument) {
            // If the file is a document (PDF, Word, Excel), send it directly
            data.append("file", file);
            uploadFile(data, syntheticEvent, field);
        } else {
            props.toaster({
                type: "error",
                message: "Unsupported file type. Please upload an image, PDF, Word, or Excel file.",
            });
        }
    };

    // Function to handle the file upload
    const uploadFile = (data, event, field) => {
        ApiFormData("post", "api/userdocupload", data).then(
            (res) => {
                props.loader(false);
                if (res.status) {
                    if (event.target.id === 'profilePhotoInput') {
                        setProfilePhoto(res.data.file);
                    } else if (event.target.id.includes('documentInput')) {
                        const documentIndex = parseInt(event.target.id.replace('documentInput', ''));
                        const updatedDocumentImages = [...documentImages];
                        updatedDocumentImages[documentIndex] = {
                            ...updatedDocumentImages[documentIndex],
                            url: res.data.file
                        };
                        setDocumentImages(updatedDocumentImages);
                    } else if (event.target.id.includes('experinecInput')) {
                        const experienceIndex = parseInt(event.target.id.replace('experinecInput', ''));
                        const updatedImages = [...experience];
                        updatedImages[experienceIndex] = {
                            ...updatedImages[experienceIndex],
                            url: res.data.file
                        };
                        setExperience(updatedImages);
                    } else {
                        setImageData(prev => ({
                            ...prev,
                            [field]: res.data.file
                        }));
                    }
                    props.toaster({ type: "success", message: res.data.message });
                }
            },
            (err) => {
                props.loader(false);
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };


    const handleUpload = (index) => {
        fileInputRefs.current[index].click();
    };

    const handleSubmit = async () => {
        try {
            props.loader(true);

            setIsCurrentlyWorking(prevState => {
                const updatedState = prevState;
                SubmitForm(updatedState);
                return prevState;
            });

        } catch (err) {
            props.loader(false);
            console.error("Error submitting form:", err);
            props.toaster({
                type: "error",
                message: err?.message || `Error ${isEdit ? 'updating' : 'adding'} driver`
            });
        }
    };

    const SubmitForm = async (isCurrentlyWorking) => {
        //    const startdate = workingDays.map((day)=> day.startworkingdate);
        const startdate = workingDays.find((day) => day.startworkingdate && !day.endworkingdate);
        console.log(startdate)
        console.log(isCurrentlyWorking)
        const enddate = workingDays.map((day) => day.endworkingdate);
        try {
            props.loader(true);
            const submitData = {
                ...formData,
                ...documentdetails,
                ...imageData,
                iscurrentlyworking: isCurrentlyWorking,
                profilePhoto: profilePhoto,
                workingdays: workingDays,
                workigdate: isCurrentlyWorking ? startdate.startworkingdate : null,
                vacationdate: !isCurrentlyWorking
                    ? new Date(enddate).setDate(new Date(enddate).getDate() + 1)
                    : null,
                Alldocuments: documentImages.map((doc, index) => ({
                    name: `Document-${index + 1}`,
                    url: doc.url
                })).filter(doc => doc.url),

                AllExperience: experience.map((doc, index) => ({
                    name: `Experience-${index + 1}`,
                    url: doc.url
                })).filter(doc => doc.url),

                H2SDetails: {
                    ...H2Sdetail,
                    url: imageData.H2S || null
                },
                BositDetails: {
                    ...bositdetail,
                    url: imageData.BOSIET || null
                },
                DivingMedical: {
                    ...divingMedicaldetail,
                    url: imageData.DIVEMEDICAL || null
                },

            };

            const endpoint = isEdit ? `api/update-driver/${router.query.id}` : 'api/add-driverx';
            const res = await Api("post", endpoint, submitData, router);

            props.loader(false);
            props.toaster({ type: "success", message: isEdit ? "Diver updated successfully" : "Diver added successfully" });

            if (isAdmin) {
                router.push('/AllProfile');
            } else {
                setIsEditing(false);
                console.log("User  is not an admin, staying on the current page.");
            }
        } catch (err) {
            props.loader(false);
            console.error("Error submitting form:", err);
            props.toaster({
                type: "error",
                message: err?.message || `Error ${isEdit ? 'updating' : 'adding'} diver`
            });
        }
    };

    const handleDiscard = () => {
        setImageData({
            Visa: "",
            CV: "",
            DivingTicket: "",
            Passport: "",
            BOSIET: "",
            DivingCertificate: "",
            DIVEMEDICAL: "",
            BOATOPERATOR: "",
            H2S: "",
            EmiratesID: "",
            FRC: "",
            RiggingAndSlinging: ""
        });
        setProfilePhoto('');
        setFormData({
            name: '',
            role: '',
            badgeNo: '',
            email: '',
            contact: '',
            location: '',
            emiratesIdExpiry: '',
            passportExpiry: '',
            VacationStartDate: '',
            ReturnDate: '',
            DOB: '',
            Nationality: '',
            PassportNo: '',
            DiverTicketNo: '',
            OPTIMAPassExpiry: '',
            VantageNo: '',
            SupervisorTicketNo: ''
        });
        setDocumentdetails({
            SeamansBook: "",
            SeamansbookexpiryDate: "",
            SupervisorTicket: "",
            SupervisorTicketexpiryDate: "",
            DivingTicketexpirydate: "",
            Cicpapassexpirydate: "",
            Offshoremedicalexpirydate: "",
            RiggingAndSlingingExpiryDate: "",
            FRCexpirydate: "",
            BoatoperatorCertexpiry: ""
        });
        setbositdetail({
            BositCERTNo: "",
            BositexpiryDate: "",
        })
        setH2Sdetail({
            H2SCERTNo: "",
            H2SexpiryDate: "",
        })
        setDivingMedicaldetail({
            doctorName: "",
            countryName: "",
            expiryDate: ""
        })
        // setWorkingDays({
        //     startworkingdate: "",
        //     endworkingdate: ""
        // })
        setExperience([{ name: 'Experience-1', url: '' }]);
        setDocumentImages([{ name: 'Document-1', url: '' }]);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (file) {
            const fakeEvent = { target: { files: [file], id: 'profilePhotoInput' } };
            handleFileChange(fakeEvent, 'profilePhoto');
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();
    };

    const getMaxDate = () => {
        const currentDate = new Date();
        const minDate = new Date(currentDate.setFullYear(currentDate.getFullYear() - 18));
        return minDate.toISOString().split('T')[0];
    }



    const [isOpen, setIsOpen] = useState(false);
    const [pendingStatusUpdate, setPendingStatusUpdate] = useState(null);

    const [experienceData, setExperienceData] = useState({
        contractor: '',
        client: '',
        position: '',
        barge: '',
        task: '',
    });

    const handleInputChange9 = (field, value) => {
        setExperienceData({ ...experienceData, [field]: value });
    };


    const setStatus = (_id, workingType) => {
        if (workingType === "vacation") {

            if (!formData.vacationdate || !imageData.startJobSupportingDoc) {
                Swal.fire({
                    title: "Required Fields Missing",
                    text: "Please fill in the vacation date and upload immigration stamp document before starting vacation.",
                    icon: "error",
                    confirmButtonColor: "#000000",
                });
                return;
            }
        }

        const message = workingType === "vacation"
            ? "You want to proceed with setting the status to vacation?"
            : "You want to proceed with setting the status to working?";

        Swal.fire({
            title: "Are you sure?",
            text: message,
            icon: "warning",
            showCancelButton: true,
            cancelButtonColor: "#d33",
            confirmButtonColor: "#000000",
            confirmButtonText: "Confirm"
        })
            .then(function (result) {
                if (result.isConfirmed) {
                    if (workingType === "vacation") {

                        setPendingStatusUpdate(_id);
                        setIsOpen(true);
                    } else {
                        const selectedDate = new Date(workingstartdate);
                        console.log(workingstartdate)
                        updateDiverStatus(_id, workingType, { workigdate: workingstartdate });
                    }
                }
            });
    };

    const updateDiverStatus = (_id, workingType, additionalData = {}) => {
        let updateData = {
            id: _id,
            workingtype: workingType,
            ...additionalData,
        };

        if (workingType === "working") {
            // updateData.workigdate = new Date().toISOString().split("T")[0]; // 
            setFormData((prevData) => ({
                ...prevData,
                vacationdate: "",
            }));
            setImageData((prevData) => ({
                ...prevData,
                startJobSupportingDoc: "",
            }));
        }

        props.loader(true);

        Api("post", `api/updateworkingdata`, updateData, router).then(
            (updateRes) => {
                console.log("Update Response:", updateRes.data?.message);

                props.loader(false);
                if (updateRes?.status) {
                    props.toaster({ type: "success", message: updateRes.data?.message });
                    getDriverById();
                    setIsCurrentlyWorking(workingType === "working");

                    try {
                        const userDetail = localStorage.getItem("userDetail");

                        if (userDetail) {
                            const user = JSON.parse(userDetail);
                            if (user) {
                                user.workingDays = workingDays
                                user.iscurrentlyworking = workingType === "working";
                                localStorage.setItem("userDetail", JSON.stringify(user));
                            } else {
                                console.log("User object is null after parsing");
                            }
                        }
                    } catch (error) {
                        console.error("Error updating local storage:", error);
                    }
                } else {
                    console.log(updateRes?.data?.message);
                    props.toaster({ type: "error", message: updateRes?.data?.message });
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

    const handleSubmitExperience = async (e) => {
        if (e) e.preventDefault();

        try {
            updateDiverStatus(pendingStatusUpdate, "vacation", {
                vacationdate: formData.vacationdate,
                endJobSupportingDoc: imageData.startJobSupportingDoc,
                ...experienceData
            });

            setIsOpen(false);
            setExperienceData({
                contractor: '',
                client: '',
                position: '',
                barge: '',
                task: '',
            });
            setFormData((prevData) => ({
                ...prevData,
                vacationdate: "",
            }));
            setImageData((prevData) => ({
                ...prevData,
                startJobSupportingDoc: "",
            }));
            setPendingStatusUpdate(null);
        } catch (err) {
            console.error("Error submitting form:", err);
            props.toaster({
                type: "error",
                message: err?.message || "An error occurred while submitting the form.",
            });
        }
    };

    const handleCheckboxChange = (value) => {
        setIsCurrentlyWorking(value);
    };

    return (
        <div className='bg-white w-full overflow-y-auto  md:p-12 p-6'>
            <div className="flex items-center justify-center">
                <div className="bg-white  rounded-lg w-full mb-10 pb-20">

                    <div className="flex  justify-between">
                        <div>
                            <h2 className="text-2xl font-bold mb-4 text-black">
                                {isEdit ? 'Edit Diverx' : " New Divex"}
                            </h2>

                        </div>
                        {isdiverx && (
                            <div className="text-xl rounded-md font-semibold mb-4 text-white bg-black px-4 py-2 cursor-pointer" onClick={() => router.push(`/downloadPdf?id=${router?.query?.id}`)}>
                                Download Documents
                            </div>
                        )}

                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-black"
                        onDrop={handleDrop}
                        onDragOver={handleDragOver}>
                        <div className="flex flex-row gap-6 items-center">
                            <div className="border-2 border-dashed cursor-pointer w-24 h-24 border-gray-300 rounded-lg mb-2 p-[1px]"
                                onClick={() => document.getElementById("profilePhotoInput").click()}
                            >
                                {profilePhoto && (
                                    <img
                                        src={profilePhoto}
                                        alt="Profile Preview"
                                        className="w-full h-full object-cover rounded-lg"
                                    />
                                )}
                            </div>

                            <div className="flex flex-col cursor-pointer text-[19px]">
                                <p onClick={() => document.getElementById("profilePhotoInput").click()}>
                                    Drag image here
                                </p>

                                {isdiverx && (
                                    <div>
                                        <p>Total Working Days: {allWorkingDaysInYear}</p>
                                        {isCurrentlyWorking ? (
                                            <p>Working Days: {totalWorkingDays}</p>
                                        ) : (
                                            <p>Vacation Days: {totalVacationDays}</p>
                                        )}
                                    </div>
                                )}

                            </div>
                            <input
                                type="file"
                                id="profilePhotoInput"
                                className="hidden"
                                onChange={(e) => handleFileChange(e, 'profilePhoto')}
                                accept=".jpg, .jpeg, .png"
                                disabled={isdiverx && !isEditing}
                            />
                        </div>
                        {isdiverx && (
                            <div className="flex flex-col justify-end items-end md:text-[19px] ">
                                <div className="relative md:w-2/3 w-full mb-4">
                                    <input
                                        className="border border-gray-300 p-2 rounded w-full pr-10 text-black"
                                        placeholder={isCurrentlyWorking ? "Vacation Start Date" : "Working Start Date"}
                                        type="text"
                                        value={formData.vacationdate}
                                        // disabled={isdiverx && !isEditing}
                                        onChange={(e) => { handleInputChange('vacationdate', e.target.value), setworkingstartdate(e.target.value) }}
                                    />
                                    <input
                                        ref={vacationStartDateRef}
                                        className="absolute inset-0 opacity-0 cursor-pointer"
                                        type="date"
                                        value={formData.vacationdate}
                                        // disabled={isdiverx && !isEditing}
                                        onChange={(e) => { handleInputChange('vacationdate', e.target.value), setworkingstartdate(e.target.value) }}
                                    />
                                    <SlCalender
                                        className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 cursor-pointer"
                                        onClick={() => handleIconClick(vacationStartDateRef)}

                                    />
                                </div>

                                <div className="w-full md:w-2/3 relative mb-4">
                                    <input
                                        className="w-full border border-gray-300 p-2 rounded bg-gray-100 cursor-pointer text-black"
                                        type="text"
                                        placeholder="Immigration stamp"
                                        value={imageData.startJobSupportingDoc}
                                        readOnly
                                        // disabled={isdiverx && !isEditing}
                                        onClick={(e) => {
                                            const fileInput = document.createElement('input');
                                            fileInput.type = 'file';
                                            fileInput.accept = 'image/*, .pdf';
                                            fileInput.onchange = (event) => handleFileChange(event, 'startJobSupportingDoc');
                                            fileInput.click();
                                        }}
                                    />
                                    <div className="absolute right-1 top-1/2 transform -translate-y-1/2">
                                        <label className="cursor-pointer px-4 py-1 rounded-md">
                                            <MdFileUpload className=" text-2xl bg-gray-100" />
                                            <input
                                                type="file"
                                                className="hidden"
                                                accept="image/* .pdf"
                                                id="input"
                                                // disabled={isdiverx && !isEditing}
                                                onChange={(e) => handleFileChange(e, 'startJobSupportingDoc')}
                                            />
                                        </label>
                                    </div>
                                </div>
                                <div className='flex md:flex-row justify-end gap-6'>
                                    {isdiverx && (
                                        <>
                                            {isCurrentlyWorking ? (
                                                <h2
                                                    className={`text-xl rounded-md font-semibold mb-4 text-white bg-black px-4 py-2 cursor-pointer`}
                                                    onClick={() =>
                                                        setStatus(diverId, 'vacation')
                                                    }
                                                >
                                                    Start Vacation
                                                </h2>
                                            ) : (
                                                <h2
                                                    className={`text-xl rounded-md font-bold mb-4 text-white bg-black px-4 py-2 cursor-pointer`}
                                                    onClick={() => setStatus(diverId, 'working')
                                                    }
                                                >
                                                    Start Work
                                                </h2>
                                            )}
                                        </>
                                    )}
                                </div>

                            </div>
                        )}

                    </div>


                    {isOpen && (
                        <div className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50">
                            <div className="bg-white rounded-lg p-6 w-full max-w-lg">
                                <h2 className="text-xl font-bold mb-4 text-black">Enter Experience Details</h2>
                                <form onSubmit={handleSubmitExperience}>
                                    <input
                                        type="text"
                                        name="contractor"
                                        placeholder="Contractor"
                                        value={experienceData.contractor}
                                        onChange={(e) => handleInputChange9('contractor', e.target.value)}
                                        className="border border-gray-300 p-2 rounded w-full mb-4 text-black"
                                        required
                                    />
                                    <input
                                        type="text"
                                        name="client"
                                        placeholder="Client"
                                        value={experienceData.client}
                                        onChange={(e) => handleInputChange9('client', e.target.value)}
                                        className="border border-gray-300 p-2 rounded w-full mb-4 text-black"
                                        required
                                    />
                                    <input
                                        type="text"
                                        name="position"
                                        placeholder="Position"
                                        value={experienceData.position}
                                        onChange={(e) => handleInputChange9('position', e.target.value)}
                                        className="border border-gray-300 p-2 rounded w-full mb-4 text-black"
                                        required
                                    />
                                    <input
                                        type="text"
                                        name="barge"
                                        placeholder="Barge"
                                        value={experienceData.barge}
                                        onChange={(e) => handleInputChange9('barge', e.target.value)}
                                        className="border border-gray-300 p-2 rounded w-full mb-4 text-black"
                                        required
                                    />
                                    <input
                                        type="text"
                                        name="task"
                                        placeholder="Task"
                                        value={experienceData.task}
                                        onChange={(e) => handleInputChange9('task', e.target.value)}
                                        className="border border-gray-300 p-2 rounded w-full mb-4 text-black"
                                        required
                                    />
                                    <div className="flex justify-center gap-8">
                                        <button
                                            type="button"
                                            onClick={() => setIsOpen(false)}
                                            className="bg-white border border-gray-300 text-black p-2 rounded px-4 py-2 "
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            type="submit"
                                            className="bg-orange-500 text-[19px] text-white rounded px-4 py-2"
                                        >
                                            Submit
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    )}

                    <div className="md:text-[19px] text-black grid grid-cols-1 md:grid-cols-2 gap-[10px] mt-2 ">
                        <div className="flex md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">NAME</label>
                            <input
                                className={`w-full md:w-2/3 border uppercase border-gray-300 p-2 text-black rounded ${isdiverx ? "cursor-pointer focus:outline-none" : ""}`}
                                placeholder="NAME"
                                type="text"
                                value={formData.name}
                                maxLength="30"
                                onChange={(e) => handleInputChange('name', e.target.value.toUpperCase())}
                                readOnly={isdiverx}
                            />
                        </div>
                        <div className="flex md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">BADGE NO</label>
                            <input
                                className={`w-full md:w-2/3 border uppercase border-gray-300 text-black p-2 rounded ${isdiverx ? "cursor-pointer focus:outline-none" : ""}`}
                                placeholder={`${isdiverx ? "Awaiting Input" : "BADGE NO."}`}
                                type="text"
                                maxlength="6"
                                pattern="^\d{6}$"
                                value={formData.badgeNo}
                                onChange={(e) => handleInputChange('badgeNo', e.target.value.toUpperCase())}
                                readOnly={isdiverx}

                            />
                        </div>

                        <div className="flex  md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">ROLE</label>
                            <select
                                className="w-full md:w-2/3 border border-gray-300 text-black p-3 rounded"
                                value={formData.role}
                                onChange={(e) => handleInputChange('role', e.target.value)}
                                disabled={isdiverx && !isEditing}
                            >
                                <option value="" disabled>Select a role</option>
                                <option value="Air Diver">Air Diver</option>
                                <option value="D.M.T">D.M.T</option>
                                <option value="Supervisor">Supervisor</option>

                                <option value="3.1u Air">3.1u Air</option>
                                <option value="3.2u Air">3.2u Air</option>
                                <option value="SAT Diver">SAT Diver</option>
                                <option value="3.1u SAT">3.1u SAT</option>
                                <option value="3.2u SAT">3.2u SAT</option>
                            </select>
                        </div>
                        <div className="flex md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full md:w-1/3">EMAIL</label>
                            <input
                                className="w-full md:w-2/3 border lowercase border-gray-300 text-black p-2 rounded"
                                placeholder={`${isdiverx ? "Awaiting Input" : "EMAIL"}`}
                                type="email"
                                value={formData.email}
                                onChange={(e) => handleInputChange('email', e.target.value.toLowerCase().trim())}
                                maxLength={40} // Set maximum length to 40 characters
                                disabled={isdiverx && !isEditing}
                            />
                        </div>
                        <div className="flex md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full md:w-1/3">Nationality</label>
                            <CountryDropdown
                                className={`w-full md:w-2/3 border border-gray-300 p-2 rounded ${isdiverx ? "cursor-pointer focus:outline-none text-black" : "text-black"}`}
                                disabled={isdiverx}
                                value={formData.Nationality}
                                onChange={(countryCode) => changeHandler('Nationality', countryCode)}

                            />
                        </div>
                        <div className="flex md:flex-row flex-col items-center ">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">Current Location</label>
                            <CountryDropdown
                                className=" w-full md:w-2/3 border border-gray-300 p-3 rounded"
                                value={formData.location}
                                onChange={(countryCode) => changeHandler('location', countryCode)}
                                disabled={isdiverx && !isEditing}
                            />
                        </div>
                        <div className="flex  md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">DOB</label>
                            <input
                                className={`w-full md:w-2/3 border border-gray-300 p-2 rounded ${isdiverx ? "cursor-pointer focus:outline-none" : ""}`}
                                placeholder="Date Of Brith"
                                type="date"
                                value={formData.DOB}
                                onChange={(e) => handleInputChange('DOB', e.target.value)}
                                max={getMaxDate()}
                                readOnly={isdiverx}
                                disabled={isdiverx && !isEditing}
                            />
                        </div>
                        <div className="flex  md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 xl:mr-16 lg:mr-12 mb-2">Contact:Home</label>
                            <PhoneInput
                                country={'ae'}
                                value={formData.Homecontact}
                                disabled={isdiverx && !isEditing}
                                onChange={(phone) => {
                                    if (phone.length <= 11) {
                                        handleInputChange('Homecontact', phone);
                                    }
                                }}
                                inputStyle={{
                                    width: 'calc(100% - 10px)',
                                    height: '48px',
                                    border: '1px solid #d1d5db',
                                    padding: '14px 40px',
                                    fontSize: '18px',
                                    borderRadius: '0.375rem',
                                    margin: '0px 10px',
                                }}
                            />

                        </div>




                        <div className="flex md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2 xl:mr-16 lg:mr-12">Contact: WorkSite</label>
                            <PhoneInput
                                country={'ae'}
                                value={formData.WorkSitecontact}
                                disabled={isdiverx && !isEditing}
                                onChange={(phone) => {
                                    if (phone.length <= 11) {
                                        handleInputChange('WorkSitecontact', phone);
                                    }
                                }}
                                inputStyle={{
                                    width: 'calc(100% - 10px)',
                                    height: '48px',
                                    border: '1px solid #d1d5db',
                                    padding: '14px 40px',
                                    fontSize: '18px',
                                    borderRadius: '0.375rem',
                                    margin: '0px 10px',
                                    color: "black"
                                }}
                            />

                        </div>

                        <div className="flex  md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2 ">Dive Medical Doctor </label>
                            <input
                                className="w-full md:w-2/3 border uppercase border-gray-300 p-2 rounded text-black"
                                placeholder={`${isdiverx ? "Awaiting Input" : "Doctor's Name"}`}
                                type="text"
                                value={divingMedicaldetail.doctorName}
                                disabled={isdiverx && !isEditing}
                                onChange={(e) => handleInputChange3('doctorName', e.target.value.toUpperCase())}
                            />

                        </div>
                        <div className="flex  md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">Dive Medical Expiry Date</label>
                            <input
                                className="w-full md:w-2/3 border border-gray-300 p-2 rounded text-black"
                                placeholder="Diving Medical Expiry Date"
                                type="date"
                                value={divingMedicaldetail.expiryDate}
                                disabled={isdiverx && !isEditing}
                                onChange={(e) => handleInputChange3('expiryDate', e.target.value)}
                            />

                        </div>
                        <div className="flex  md:flex-row flex-col items-center ">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">Dive Medical Country</label>
                            <CountryDropdown
                                className="w-full md:w-2/3 border border-gray-300 p-3 rounded text-black"
                                value={divingMedicaldetail.CourntryName}
                                disabled={isdiverx && !isEditing}
                                onChange={(countryCode) => changeHandler('CourntryName', countryCode)}
                            />
                        </div>
                        <div className="flex  md:flex-row flex-col items-center ">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">Offshore medical expiry date</label>
                            <input
                                className="w-full md:w-2/3 border border-gray-300 p-2 rounded text-black"
                                placeholder="Supervisor Ticket Expiry Date"
                                disabled={isdiverx && !isEditing}
                                type="date"
                                value={documentdetails.Offshoremedicalexpirydate}
                                onChange={(e) => handleInputChange6('Offshoremedicalexpirydate', e.target.value)}
                            />
                        </div>




                        <div className="flex  md:flex-row flex-col items-center">
                            <label className="block text-gray-700  w-full md:w-1/3 mb-2">BOSIET CERTIFICATE NUMBER
                            </label>
                            <input
                                className="w-full md:w-2/3 border uppercase border-gray-300 p-2 rounded text-black"
                                placeholder={`${isdiverx ? "Awaiting Input" : "BOSIET Certificate No"}`}
                                type="text"
                                maxlength="16"
                                value={bositdetail.BositCERTNo}
                                disabled={isdiverx && !isEditing}
                                onChange={(e) => handleInputChange4('BositCERTNo', e.target.value.toUpperCase())}
                            />
                        </div>
                        <div className="flex  md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">BOSIET Expiry Date</label>
                            <input
                                className="w-full md:w-2/3 border border-gray-300 p-2 rounded text-black"
                                placeholder="BOSIET Expiry Date"
                                type="date"
                                value={bositdetail.BositexpiryDate}
                                disabled={isdiverx && !isEditing}
                                onChange={(e) => handleInputChange4('BositexpiryDate', e.target.value)}
                            />
                        </div>
                        <div className="flex  md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">BOSIET #</label>
                            <input
                                className="w-full md:w-2/3 border uppercase border-gray-300 p-2 rounded text-black"
                                placeholder={`${isdiverx ? "Awaiting Input" : "BOSIET #"}`}
                                disabled={isdiverx && !isEditing}
                                type="text"
                                value={bositdetail.BOSIETOpitoNo}
                                onChange={(e) => handleInputChange4('BOSIETOpitoNo', e.target.value.toUpperCase())}
                            />
                        </div>


                        <div className="flex  md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">H2S CERTIFICATE NUMBER</label>
                            <input
                                className="w-full md:w-2/3 border uppercase border-gray-300 p-2 rounded text-black"
                                placeholder={`${isdiverx ? "Awaiting Input" : "H2S Certificate No"}`}
                                type="text"
                                maxlength="16"
                                value={H2Sdetail.H2SCERTNo}
                                disabled={isdiverx && !isEditing}
                                onChange={(e) => handleInputChange5('H2SCERTNo', e.target.value.toUpperCase())}
                            />
                        </div>
                        <div className="flex  md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">H2S Expiry Date</label>
                            <input
                                className="w-full md:w-2/3 border border-gray-300 p-2 rounded text-black"
                                placeholder="H2S Expiry Date"
                                type="date"
                                value={H2Sdetail.H2SexpiryDate}
                                disabled={isdiverx && !isEditing}
                                onChange={(e) => handleInputChange5('H2SexpiryDate', e.target.value)}
                            />
                        </div> <div className="flex  md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">H2S #</label>
                            <input
                                className="w-full md:w-2/3 border uppercase border-gray-300 p-2 rounded text-black"

                                placeholder={`${isdiverx ? "Awaiting Input" : "H2S #"}`}
                                type="text"
                                maxLength="10"
                                value={H2Sdetail.H2SOpitoNO}
                                disabled={isdiverx && !isEditing}
                                onChange={(e) => handleInputChange5('H2SOpitoNO', e.target.value.toUpperCase())}
                            />
                        </div>

                        <div className="flex  md:flex-row flex-col items-center">
                            <label className="block text-gray-700 mb-2 w-full md:w-1/3">Passport No</label>
                            <input
                                className="w-full md:w-2/3 border uppercase border-gray-300 p-2 rounded text-black"

                                placeholder={`${isdiverx ? "Awaiting Input" : "Passport No "}`}
                                type="text"
                                maxlength="20"
                                value={formData.PassportNo}
                                disabled={isdiverx && !isEditing}
                                onChange={(e) => handleInputChange('PassportNo', e.target.value.toUpperCase())}
                            />
                        </div>
                        <div className="flex  md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">Passport Expiry</label>

                            <input
                                className="w-full md:w-2/3 border border-gray-300 p-2 rounded"
                                placeholder="PASSPORT EXPIRY"
                                type="date"
                                value={formData.passportExpiry}
                                disabled={isdiverx && !isEditing}
                                onChange={(e) => handleInputChange('passportExpiry', e.target.value)}
                            />
                        </div>

                        <div className="flex  md:flex-row flex-col items-center ">
                            <label className="block text-gray-700 w-full md:w-1/3">Seaman's Book No </label>
                            <input
                                className="w-full md:w-2/3 border uppercase border-gray-300 p-2 rounded text-black"

                                placeholder={`${isdiverx ? "Awaiting Input" : "Seaman's Book No "}`}
                                type="text"
                                maxlength="15"
                                value={documentdetails.SeamansBook}
                                disabled={isdiverx && !isEditing}
                                onChange={(e) => handleInputChange6('SeamansBook', e.target.value.toUpperCase())}
                            />
                        </div>

                        <div className="flex  md:flex-row flex-col items-center ">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">Seaman's Book Expiry Date</label>
                            <input
                                className="w-full md:w-2/3 border border-gray-300 p-2 rounded text-black"
                                placeholder="Seaman's Book Expiry Date"
                                type="date"
                                disabled={isdiverx && !isEditing}
                                value={documentdetails.SeamansbookexpiryDate}
                                onChange={(e) => handleInputChange6('SeamansbookexpiryDate', e.target.value.toUpperCase())}
                            />
                        </div>
                        <div className="flex  md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full mb-2 md:w-1/3">Vantage No</label>
                            <input
                                className="w-full md:w-2/3 border uppercase border-gray-300 p-2 rounded text-black"
                                placeholder={`${isdiverx ? "Awaiting Input" : "Vantage No"}`}
                                type="text"
                                maxlength="10"
                                value={formData.VantageNo}
                                disabled={isdiverx && !isEditing}
                                onChange={(e) => handleInputChange('VantageNo', e.target.value.toUpperCase())}
                            />
                        </div>
                        <div className="flex  md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full mb-2 md:w-1/3">Supervisor Ticket #</label>
                            <input
                                className="w-full md:w-2/3 border uppercase border-gray-300 p-2 rounded text-black"
                                placeholder={`${isdiverx ? "Awaiting Input" : "Supervisor Ticket #"}`}
                                type="text"
                                maxlength="16"
                                value={formData.SupervisorTicketNo}
                                disabled={isdiverx && !isEditing}
                                onChange={(e) => handleInputChange('SupervisorTicketNo', e.target.value.toUpperCase())}
                            />
                        </div>
                        

                        <div className="flex  md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">CICPA PASS </label>
                            <input
                                className="w-full md:w-2/3 border uppercase border-gray-300 p-2 rounded text-black"
                                placeholder="CICPAPAS Expiry Date"
                                type="date"
                                disabled={isdiverx && !isEditing}
                                value={documentdetails.Cicpapassexpirydate}
                                onChange={(e) => handleInputChange6('Cicpapassexpirydate', e.target.value)}
                            />
                        </div>

                        <div className="flex  md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full mb-2 md:w-1/3">Diving Qualification Type </label>
                            <input
                                className="w-full md:w-2/3 border uppercase border-gray-300 p-2 rounded text-black"
                                placeholder={`${isdiverx ? "Awaiting Input" : "Diving Qualification Type "}`}
                                type="text"
                                maxlength="40"
                                value={formData.DivingQualificationType}
                                disabled={isdiverx && !isEditing}
                                onChange={(e) => handleInputChange('DivingQualificationType', e.target.value.toUpperCase())}
                            />
                        </div>

                        <div className="flex  md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full mb-2 md:w-1/3">Diver Ticket #</label>
                            <input
                                className="w-full md:w-2/3 border uppercase border-gray-300 p-2 rounded text-black"
                                placeholder={`${isdiverx ? "Awaiting Input" : "Diver Ticket #"}`}
                                type="text"
                                maxlength="10"
                                value={formData.DiverTicketNo}
                                disabled={isdiverx && !isEditing}
                                onChange={(e) => handleInputChange('DiverTicketNo', e.target.value.toUpperCase())}
                            />
                        </div>
                        <div className="flex  md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full mb-2 md:w-1/3">Diving Qualification Card #</label>
                            <input
                                className="w-full md:w-2/3 border uppercase border-gray-300 p-2 rounded text-black"
                                placeholder={`${isdiverx ? "Awaiting Input" : "Card #"}`}
                                type="text"
                                maxlength="20"
                                value={formData.DivingQualificationCardNo}
                                disabled={isdiverx && !isEditing}
                                onChange={(e) => handleInputChange('DivingQualificationCardNo', e.target.value.toUpperCase())}
                            />
                        </div>
                        
                        <div className="flex  md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full mb-2 md:w-1/3">Diving Qualification Issue Date </label>
                            <input
                                className="w-full md:w-2/3 border uppercase border-gray-300 p-2 rounded text-black"
                                placeholder={`${isdiverx ? "Awaiting Input" : "DivingQualificationIssueDate #"}`}
                                type="date"
                                maxlength="10"
                                value={formData.DivingQualificationIssueDate}
                                disabled={isdiverx && !isEditing}
                                onChange={(e) => handleInputChange('DivingQualificationIssueDate', e.target.value.toUpperCase())}
                            />
                        </div>

                        <div className="flex flex-col md:flex-row md:items-center w-full">
                            <label className="text-gray-700 w-full md:w-1/3 mb-2 md:mb-0">
                                Diving Ticket Expiry Date
                            </label>
                            <div className="flex flex-row items-center w-full md:w-2/3">
                                <input
                                    className="flex-grow border border-gray-300 p-2 rounded text-black"
                                    placeholder="Diving Ticket Expiry Date"
                                    type="date"
                                    disabled={isdiverx && !isEditing}
                                    value={documentdetails.isDivingTicketNA ? '' : documentdetails.DivingTicketexpirydate || ''}
                                    onChange={(e) => handleInputChange6('DivingTicketexpirydate', e.target.value)}
                                />
                                <div className="flex items-center ml-4">
                                    <input
                                        type="checkbox"
                                        id="divingTicketNA"
                                        disabled={isdiverx && !isEditing}
                                        checked={documentdetails.isDivingTicketNA}
                                        onChange={(e) => handleInputChange6('isDivingTicketNA', e.target.checked)}
                                    />
                                    <label htmlFor="divingTicketNA" className="ml-2 text-gray-700">
                                        N/A
                                    </label>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col md:flex-row md:items-center w-full">
                            <label className="text-gray-700 w-full md:w-1/3 mb-2 md:mb-0">
                                Supervisor Ticket Expiry Date
                            </label>
                            <div className="flex flex-row items-center w-full md:w-2/3">
                                <input
                                    className="flex-grow border border-gray-300 p-2 rounded text-black"
                                    placeholder="Diving Ticket Expiry Date"
                                    type="date"
                                    disabled={isdiverx && !isEditing}
                                    value={documentdetails.isSupervisorTicketNA ? '' : documentdetails.SupervisorTicketexpiryDate || ''}
                                    onChange={(e) => handleInputChange6('SupervisorTicketexpiryDate', e.target.value)}
                                />
                                <div className="flex items-center ml-4">
                                    <input
                                        type="checkbox"
                                        id="divingTicketNA"
                                        checked={documentdetails.isSupervisorTicketNA}
                                        disabled={isdiverx && !isEditing}
                                        onChange={(e) => handleInputChange6('isSupervisorTicketNA', e.target.checked)}
                                    />
                                    <label htmlFor="divingTicketNA" className="ml-2 text-gray-700">
                                        N/A
                                    </label>
                                </div>
                            </div>
                        </div>
                        <div className="flex  md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full mb-2 md:w-1/3">OPTIMA Pass </label>
                            <input
                                className="w-full md:w-2/3 border border-gray-300 p-2 rounded text-black"
                                placeholder="OPTIMA Pass Expiry"
                                type="date"
                                disabled={isdiverx && !isEditing}
                                value={formData.OPTIMAPassExpiry}
                                onChange={(e) => handleInputChange('OPTIMAPassExpiry', e.target.value)}
                            />
                        </div>

                        <div className="flex  md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">Rigging And Slinging Expiry Date</label>
                            <input
                                className="w-full md:w-2/3 border border-gray-300 p-2 rounded text-black"
                                placeholder="Rigging And Slinging ExpiryDate"
                                type="date"
                                disabled={isdiverx && !isEditing}
                                value={documentdetails.RiggingAndSlingingExpiryDate}
                                onChange={(e) => handleInputChange6('RiggingAndSlingingExpiryDate', e.target.value)}
                            />
                        </div>
                        <div className="flex md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">Boat Operator Cert Expiry Date</label>
                            <input
                                className="w-full md:w-2/3 border border-gray-300 p-2 rounded text-black"
                                placeholder="Rigging And Slinging ExpiryDate"
                                type="date"
                                disabled={isdiverx && !isEditing}
                                value={documentdetails.BoatoperatorCertexpiry}
                                onChange={(e) => handleInputChange6('BoatoperatorCertexpiry', e.target.value)}
                            />
                        </div>
                        <div className="flex  md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">FRC Expiry date</label>
                            <input
                                className="w-full md:w-2/3 border border-gray-300 p-2 rounded text-black"
                                placeholder="FRC Expiry Date"
                                type="date"
                                disabled={isdiverx && !isEditing}
                                value={documentdetails.FRCexpirydate}
                                onChange={(e) => handleInputChange6('FRCexpirydate', e.target.value)}
                            />
                        </div>
                        <div className="flex  md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">Emirates ID Expiry</label>
                            <input
                                className="w-full md:w-2/3 border border-gray-300 p-2 rounded text-black"
                                placeholder="EMIRATES ID EXPIRY"
                                type="date"
                                disabled={isdiverx && !isEditing}
                                value={formData.emiratesIdExpiry}
                                onChange={(e) => handleInputChange('emiratesIdExpiry', e.target.value)}
                            />
                        </div>
                        <div className="flex  md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full mb-2 md:w-1/3">D.M.T. Ticket #</label>
                            <input
                                className="w-full md:w-2/3 border uppercase border-gray-300 p-2 rounded text-black"
                                placeholder={`${isdiverx ? "Awaiting Input" : "D.M.T. Ticket #"}`}
                                type="text"
                                maxlength="10"
                                value={formData.DMTTicketNo}
                                disabled={isdiverx && !isEditing}
                                onChange={(e) => handleInputChange('DMTTicketNo', e.target.value.toUpperCase())}
                            />
                        </div>
                        <div className="flex  md:flex-row flex-col items-center ">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-1">D.M.T. Certificate Expiry Date</label>
                            <input
                                className="w-full md:w-2/3 border border-gray-300 p-2 rounded"
                                placeholder="DMT Certificate Expiry Date"
                                type="date"
                                disabled={isdiverx && !isEditing}
                                value={documentdetails.DMTcertificateExpiryDate}
                                onChange={(e) => handleInputChange6('DMTcertificateExpiryDate', e.target.value)}
                            />
                        </div>

                        <div className="relative  md:flex-row flex-col flex items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2"> Rigging and Slinging</label>
                            <input
                                className="w-full md:w-2/3 border  cursor-pointer border-gray-300 p-2 rounded bg-gray-100 text-black"
                                type="text"
                                placeholder="Upload documents"
                                value={imageData.RiggingAndSlinging || "Awaiting Input"}
                                readOnly
                                disabled={isdiverx && !isEditing}
                                onClick={(e) => {
                                    const fileInput = document.createElement('input');
                                    fileInput.type = 'file';
                                    fileInput.accept = '.pdf';
                                    fileInput.onchange = (event) => handleFileChange(event, 'RiggingAndSlinging');
                                    fileInput.click();
                                }}
                            />
                            <div className="absolute right-1 top-1/2 transform -translate-y-1/2">
                                <label className="cursor-pointer px-4 py-1 rounded-md">
                                    <MdFileUpload className="text-[24px] bg-gray-100 w-[14] h-[8] md:mt-0 mt-8" />
                                    <input
                                        type="file"
                                        className="hidden"
                                        accept=".pdf"
                                        id="input"
                                        disabled={isdiverx && !isEditing}
                                        onChange={(e) => handleFileChange(e, 'RiggingAndSlinging')}
                                    />
                                </label>
                            </div>
                        </div>

                        <div className="relative md:flex-row flex-col flex items-center">
                            <label className="block text-gray-700 w-full mb-2 md:w-1/3">Boat Operator Cert</label>
                            <input
                                className="w-full md:w-2/3 border cursor-pointer border-gray-300 p-2 rounded bg-gray-100 text-black"
                                type="text"
                                placeholder="Upload documents"

                                value={imageData.BOATOPERATOR || "Awaiting Input"}
                                readOnly
                                disabled={isdiverx && !isEditing}
                                onClick={(e) => {
                                    const fileInput = document.createElement('input');
                                    fileInput.type = 'file';
                                    fileInput.accept = '.pdf';
                                    fileInput.onchange = (event) => handleFileChange(event, 'BOATOPERATOR');
                                    fileInput.click();
                                }}
                            />
                            <div className="absolute right-1 top-1/2 transform -translate-y-1/2">
                                <label className="cursor-pointer px-4 py-1 rounded-md">
                                    <MdFileUpload className="text-[24px] bg-gray-100 w-[14] h-[8] md:mt-0 mt-8" />
                                    <input
                                        type="file"
                                        className="hidden"
                                        accept=".pdf"
                                        id="input"
                                        disabled={isdiverx && !isEditing}
                                        onChange={(e) => handleFileChange(e, 'BOATOPERATOR')}
                                    />
                                </label>
                            </div>
                        </div>
                        <div className="relative md:flex-row flex-col flex items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2"> FRC</label>
                            <input
                                className="w-full md:w-2/3 border cursor-pointer border-gray-300 p-2 rounded bg-gray-100 text-black"
                                type="text"
                                disabled={isdiverx && !isEditing}
                                placeholder="Upload documents"
                                value={imageData.FRC || "Awaiting Input"}
                                readOnly
                                onClick={(e) => {
                                    const fileInput = document.createElement('input');
                                    fileInput.type = 'file';
                                    fileInput.accept = '.pdf';
                                    fileInput.onchange = (event) => handleFileChange(event, 'FRC');
                                    fileInput.click();
                                }}
                            />
                            <div className="absolute right-1 top-1/2 transform -translate-y-1/2">
                                <label className="cursor-pointer px-4 py-1 rounded-md">
                                    <MdFileUpload className="text-[24px] bg-gray-100 w-[14] h-[8] md:mt-0 mt-8" />
                                    <input
                                        type="file"
                                        className="hidden"
                                        accept=".pdf"
                                        disabled={isdiverx && !isEditing}
                                        id="input"
                                        onChange={(e) => handleFileChange(e, 'FRC')}
                                    />
                                </label>
                            </div>
                        </div>
                        <div className="relative md:flex-row flex-col flex items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">H2S</label>
                            <input
                                className="w-full md:w-2/3 border cursor-pointer border-gray-300 p-2 rounded bg-gray-100 text-black"
                                type="text"
                                placeholder="Upload documents"
                                value={imageData.H2S || "Awaiting Input"}
                                readOnly
                                disabled={isdiverx && !isEditing}
                                onClick={(e) => {
                                    const fileInput = document.createElement('input');
                                    fileInput.type = 'file';
                                    fileInput.accept = '.pdf';
                                    fileInput.onchange = (event) => handleFileChange(event, 'H2S');
                                    fileInput.click();
                                }}
                            />
                            <div className="absolute right-1 top-1/2 transform -translate-y-1/2">
                                <label className="cursor-pointer px-4 py-1 rounded-md">
                                    <MdFileUpload className="text-[24px] md:mt-0 mt-8 bg-gray-100 w-[14] h-[8]" />
                                    <input
                                        type="file"
                                        className="hidden"
                                        disabled={isdiverx && !isEditing}
                                        accept=".pdf"
                                        id="input"
                                        onChange={(e) => handleFileChange(e, 'H2S')}
                                    />
                                </label>
                            </div>
                        </div>


                        <div className="relative md:flex-row flex-col flex items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">Emirates ID</label>
                            <input
                                className="w-full md:w-2/3 border cursor-pointer border-gray-300 p-2 rounded bg-gray-100 text-black"
                                type="text"
                                placeholder="Upload documents"
                                disabled={isdiverx && !isEditing}

                                value={imageData.EmiratesID || "Awaiting Input"}
                                readOnly
                                onClick={(e) => {
                                    const fileInput = document.createElement('input');
                                    fileInput.type = 'file';
                                    fileInput.accept = '.pdf';
                                    fileInput.onchange = (event) => handleFileChange(event, 'EmiratesID');
                                    fileInput.click();
                                }}
                            />
                            <div className="absolute right-1 top-1/2 transform -translate-y-1/2">
                                <label className="cursor-pointer px-4 py-1 rounded-md">
                                    <MdFileUpload className="text-[24px] md:mt-0 mt-8 bg-gray-100 w-[14] h-[8]" />
                                    <input
                                        type="file"
                                        className="hidden"
                                        disabled={isdiverx && !isEditing}
                                        accept=".pdf"
                                        id="input"
                                        onChange={(e) => handleFileChange(e, 'EmiratesID')}
                                    />
                                </label>
                            </div>
                        </div>

                        <div className="relative md:flex-row flex-col flex items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">Visa</label>
                            <input
                                className="w-full md:w-2/3 border cursor-pointer border-gray-300 p-2 rounded bg-gray-100 text-black"
                                type="text"
                                placeholder="Upload documents"
                                disabled={isdiverx && !isEditing}
                                value={imageData.Visa || "Awaiting Input"}
                                readOnly
                                onClick={(e) => {
                                    const fileInput = document.createElement('input');
                                    fileInput.type = 'file';
                                    fileInput.accept = '.pdf';
                                    fileInput.onchange = (event) => handleFileChange(event, 'Visa');
                                    fileInput.click();
                                }}
                            />
                            <div className="absolute right-1 top-1/2 transform -translate-y-1/2">
                                <label className="cursor-pointer px-4 py-1 rounded-md">
                                    <MdFileUpload className="md:mt-0 mt-8 text-[24px] bg-gray-100 w-[14] h-[8]" />
                                    <input
                                        type="file"
                                        id="input"
                                        className="hidden"
                                        disabled={isdiverx && !isEditing}
                                        accept=".pdf"
                                        onChange={(e) => handleFileChange(e, 'Visa')}
                                    />
                                </label>
                            </div>
                        </div>

                        <div className="relative md:flex-row flex-col flex items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">CV</label>
                            <input
                                className="w-full md:w-2/3 border cursor-pointer border-gray-300 p-2 rounded bg-gray-100 text-black"
                                type="text"
                                placeholder="Upload documents"
                                value={imageData.CV || "Awaiting Input"}
                                readOnly
                                disabled={isdiverx && !isEditing}
                                onClick={(e) => {
                                    const fileInput = document.createElement('input');
                                    fileInput.type = 'file';
                                    fileInput.accept = '.doc, .docx';
                                    fileInput.onchange = (event) => handleFileChange(event, 'CV');
                                    fileInput.click();
                                }}
                            />
                            <div className="absolute right-1 top-1/2 transform -translate-y-1/2">
                                <label className="cursor-pointer px-4 py-1 rounded-md">
                                    <MdFileUpload className="md:mt-0 mt-8 text-[24px] bg-gray-100 w-[14] h-[8]" />
                                    <input
                                        type="file"
                                        className="hidden"
                                        accept='.doc, .docx'
                                        id="input"
                                        disabled={isdiverx && !isEditing}
                                        onChange={(e) => handleFileChange(e, 'CV')}
                                    />
                                </label>
                            </div>
                        </div>
                        <div className="relative md:flex-row flex-col flex items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">BOSIET</label>
                            <input
                                className="w-full md:w-2/3 border cursor-pointer border-gray-300 p-2 rounded bg-gray-100 text-black"
                                type="text"
                                placeholder="Upload documents"
                                value={imageData.BOSIET || "Awaiting Input"}
                                readOnly
                                disabled={isdiverx && !isEditing}
                                onClick={(e) => {
                                    const fileInput = document.createElement('input');
                                    fileInput.type = 'file';
                                    fileInput.accept = '.pdf';
                                    fileInput.onchange = (event) => handleFileChange(event, 'BOSIET');
                                    fileInput.click();
                                }}
                            />
                            <div className="absolute right-1 top-1/2 transform -translate-y-1/2">
                                <label className="cursor-pointer px-4 py-1 rounded-md">
                                    <MdFileUpload className="md:mt-0 mt-8 text-[24px] bg-gray-100 w-[14] h-[8]" />
                                    <input
                                        type="file"
                                        className="hidden"
                                        accept=".pdf"
                                        disabled={isdiverx && !isEditing}
                                        id="input"
                                        onChange={(e) => handleFileChange(e, 'BOSIET')}
                                    />
                                </label>
                            </div>
                        </div>

                        <div className="relative md:flex-row flex-col flex items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">Diving Ticket</label>
                            <input
                                className="w-full md:w-2/3 border cursor-pointer border-gray-300 p-2 rounded bg-gray-100 text-black"
                                type="text"
                                placeholder="Upload documents"
                                value={imageData.DivingTicket || "Awaiting Input"}
                                readOnly
                                disabled={isdiverx && !isEditing}
                                onClick={(e) => {
                                    const fileInput = document.createElement('input');
                                    fileInput.type = 'file';
                                    fileInput.accept = '.pdf';
                                    fileInput.onchange = (event) => handleFileChange(event, 'DivingTicket');
                                    fileInput.click();
                                }}
                            />
                            <div className="absolute right-1 top-1/2 transform -translate-y-1/2">
                                <label className="cursor-pointer px-4 py-1 rounded-md">
                                    <MdFileUpload className="md:mt-0 mt-8 text-[24px] bg-gray-100 w-[14] h-[8]" />
                                    <input
                                        type="file"
                                        id="input"
                                        className="hidden"
                                        accept=".pdf"
                                        disabled={isdiverx && !isEditing}
                                        onChange={(e) => handleFileChange(e, 'DivingTicket')}
                                    />
                                </label>
                            </div>
                        </div>

                        <div className="relative md:flex-row flex-col flex items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">Passport</label>
                            <input
                                className="w-full md:w-2/3 border cursor-pointer border-gray-300 p-2 rounded bg-gray-100 text-black"
                                type="text"
                                placeholder="Upload documents"
                                value={imageData.Passport || "Awaiting Input"}
                                disabled={isdiverx && !isEditing}
                                readOnly
                                onClick={(e) => {
                                    const fileInput = document.createElement('input');
                                    fileInput.type = 'file';
                                    fileInput.accept = '.pdf';
                                    fileInput.onchange = (event) => handleFileChange(event, 'Passport');
                                    fileInput.click();
                                }}
                            />
                            <div className="absolute right-1 top-1/2 transform -translate-y-1/2">
                                <label className="cursor-pointer px-4 py-1 rounded-md">
                                    <MdFileUpload className="md:mt-0 mt-8 text-[24px] bg-gray-100 w-[14] h-[8]" />
                                    <input
                                        type="file"
                                        className="hidden"
                                        disabled={isdiverx && !isEditing}
                                        id='input'
                                        accept=".pdf"
                                        onChange={(e) => handleFileChange(e, 'Passport')}
                                    />
                                </label>
                            </div>
                        </div>

                        <div className="relative md:flex-row flex-col flex items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">Diving Certificate</label>
                            <div className="w-full md:w-2/3 relative">
                                <input
                                    className="w-full border border-gray-300 p-2 rounded bg-gray-100 cursor-pointer text-black"
                                    type="text"
                                    placeholder="Upload documents"
                                    value={imageData.DivingCertificate || "Awaiting Input"}
                                    readOnly
                                    disabled={isdiverx && !isEditing}
                                    onClick={(e) => {
                                        const fileInput = document.createElement('input');
                                        fileInput.type = 'file';
                                        fileInput.accept = '.pdf';
                                        fileInput.onchange = (event) => handleFileChange(event, 'DivingCertificate');
                                        fileInput.click();
                                    }}
                                />
                                <div className="absolute right-1 top-1/2 transform -translate-y-1/2">
                                    <label className="cursor-pointer px-4 py-1 rounded-md">
                                        <MdFileUpload className=" text-2xl bg-gray-100" />
                                        <input
                                            type="file"
                                            className="hidden"
                                            accept=".pdf"
                                            id="input"
                                            disabled={isdiverx && !isEditing}
                                            onChange={(e) => handleFileChange(e, 'DivingCertificate')}
                                        />
                                    </label>
                                </div>
                            </div>
                        </div>

                        <div className="relative flex md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">Dive Medical</label>
                            <input
                                className="w-full md:w-2/3 border cursor-pointer border-gray-300 p-2 rounded bg-gray-100 text-black"
                                type="text"
                                placeholder="Upload documents"
                                readOnly
                                disabled={isdiverx && !isEditing}
                                value={imageData.DIVEMEDICAL || "Awaiting Input"}

                                onClick={(e) => {
                                    const fileInput = document.createElement('input');
                                    fileInput.type = 'file';
                                    fileInput.accept = '.pdf';
                                    fileInput.onchange = (event) => handleFileChange(event, 'DIVEMEDICAL');
                                    fileInput.click();
                                }}
                            />
                            <div className="absolute right-1 top-1/2 transform -translate-y-1/2">
                                <label className="cursor-pointer px-4 py-1 rounded-md">
                                    <MdFileUpload className="md:mt-0 mt-8 text-[24px] bg-gray-100 w-[14] h-[8]" />
                                    <input
                                        type="file"
                                        className="hidden"
                                        accept=".pdf"
                                        id="input"
                                        disabled={isdiverx && !isEditing}
                                        onChange={(e) => handleFileChange(e, 'DIVEMEDICAL')}
                                    />
                                </label>
                            </div>
                        </div>
                        <div className="relative flex md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">Supervisor Ticket </label>
                            <input
                                className="w-full md:w-2/3  border cursor-pointer border-gray-300 p-2 rounded bg-gray-100 text-black"
                                type="text"
                                disabled={isdiverx && !isEditing}
                                placeholder="Upload documents"
                                value={imageData.SupervisorTicketupload || "Awaiting Input"}
                                readOnly
                                onClick={(e) => {
                                    const fileInput = document.createElement('input');
                                    fileInput.type = 'file';
                                    fileInput.accept = '.pdf';
                                    fileInput.onchange = (event) => handleFileChange(event, 'SupervisorTicketupload');
                                    fileInput.click();
                                }}
                            />
                            <div className="absolute right-1 top-1/2 transform -translate-y-1/2">
                                <label className="cursor-pointer px-4 py-1 rounded-md">
                                    <MdFileUpload className="md:mt-0 mt-8 text-[24px] bg-gray-100 w-[14] h-[8]" />
                                    <input
                                        type="file"
                                        className="hidden"
                                        accept=".pdf"
                                        id="input"
                                        disabled={isdiverx && !isEditing}
                                        onChange={(e) => handleFileChange(e, 'SupervisorTicketupload')}
                                    />
                                </label>
                            </div>
                        </div>
                        <div className="relative flex md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">D.M.T. certificate </label>
                            <input
                                className="w-full md:w-2/3 border cursor-pointer border-gray-300 p-2 rounded bg-gray-100 text-black "
                                type="text"
                                placeholder="Upload documents"
                                value={imageData.DMTcertificate || "Awaiting Input"}
                                readOnly
                                disabled={isdiverx && !isEditing}
                                onClick={(e) => {
                                    const fileInput = document.createElement('input');
                                    fileInput.type = 'file';
                                    fileInput.accept = '.pdf';
                                    fileInput.onchange = (event) => handleFileChange(event, 'DMTcertificate');
                                    fileInput.click();
                                }}
                            />
                            <div className="absolute right-1 top-1/2 transform -translate-y-1/2">
                                <label className="cursor-pointer px-4 py-1 rounded-md">
                                    <MdFileUpload className="md:mt-0 mt-8 text-[24px] bg-gray-100 w-[14] h-[8]" />
                                    <input
                                        type="file"
                                        className="hidden"
                                        accept=".pdf"
                                        id='input'
                                        disabled={isdiverx && !isEditing}
                                        onChange={(e) => handleFileChange(e, 'DMTcertificate')}
                                    />
                                </label>
                            </div>
                        </div>
                        <div className="relative flex md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">Seamans book</label>

                            <input
                                className="w-full md:w-2/3 border cursor-pointer border-gray-300 p-2 rounded bg-gray-100 text-black"
                                type="text"
                                placeholder="Upload documents"
                                value={imageData.Seamansbookupload || "Awaiting Input"}
                                readOnly
                                disabled={isdiverx && !isEditing}
                                onClick={(e) => {
                                    const fileInput = document.createElement('input');
                                    fileInput.type = 'file';
                                    fileInput.accept = '.pdf';
                                    fileInput.onchange = (event) => handleFileChange(event, 'Seamansbookupload');
                                    fileInput.click();
                                }}
                            />
                            <div className="absolute right-1 top-1/2 transform -translate-y-1/2">
                                <label className="cursor-pointer px-4 py-1 rounded-md">
                                    <MdFileUpload className="md:mt-0 mt-8 text-[24px] bg-gray-100 w-[14] h-[8]" />
                                    <input
                                        type="file"
                                        className="hidden"
                                        accept=".pdf"
                                        id="input"
                                        disabled={isdiverx && !isEditing}
                                        onChange={(e) => handleFileChange(e, 'Seamansbookupload')}
                                    />
                                </label>
                            </div>



                        </div>
                        <div className="flex md:flex-row flex-col items-center">
                            <label className="block text-gray-700 w-full md:w-1/3 mb-2">
                                Currently Working
                            </label>
                            <div className="w-full md:w-2/3 flex gap-4">
                                <div className="flex items-center">
                                    <input
                                        type="radio"
                                        id="working-yes"
                                        name="currentlyWorking"
                                        className="mr-2"
                                        checked={isCurrentlyWorking === true}
                                        onChange={() => handleCheckboxChange(true)}
                                        disabled={isdiverx && !isEditing}
                                    />
                                    <label htmlFor="working-yes">Yes</label>
                                </div>
                                <div className="flex items-center">
                                    <input
                                        type="radio"
                                        id="working-no"
                                        name="currentlyWorking"
                                        className="mr-2"
                                        checked={isCurrentlyWorking === false}
                                        onChange={() => handleCheckboxChange(false)}
                                        disabled={isdiverx && !isEditing}
                                    />
                                    <label htmlFor="working-no">No</label>
                                </div>
                            </div>
                        </div>

                    </div>

                    <div className="working-days-container w-full border-[2px] rounded-lg border-gray-200 mt-4 text-black">
                        <h2 className='md:text-[24px] text-[20px] font-semibold p-2 mt-3 text-black'> Working days </h2>
                        {workingDays.map((day, index) => (
                            <div key={index} className="md:p-4 p-6 md:text-[19px] flex md:flex-row flex-col items-center mb-2 md:mb-0">

                                <div className="mb-2 flex flex-col md:flex-row items-center w-full mr-2">
                                    <label className="block text-gray-700 md:w-1/3 w-full mb-2">Start Date</label>
                                    <input
                                        className="border md:w-2/3 w-full border-gray-300 p-2 rounded text-black"
                                        type="date"
                                        value={day.startworkingdate}
                                        disabled={isdiverx && !isEditing}
                                        min="2024-01-01"
                                        onChange={(e) => handleInputChange7(index, 'startworkingdate', e.target.value)}
                                    />
                                </div>
                                <div className=" mb-2 flex flex-col md:flex-row items-center w-full">
                                    <label className="block text-gray-700 mb-2 md:w-1/3 w-full">End Date</label>
                                    <input
                                        className="border md:w-2/3 w-full border-gray-300 p-2 rounded text-black"
                                        type="date"
                                        value={day.endworkingdate}
                                        disabled={isdiverx && !isEditing || (index === workingDays.length - 1 && isCurrentlyWorking)}
                                        min={day.startworkingdate}
                                        onChange={(e) => handleInputChange7(index, 'endworkingdate', e.target.value)}
                                    />
                                </div>

                            </div>
                        ))}
                        {!isdiverx && (
                            <button
                                className="bg-black text-white p-2 mb-4 ms-4 rounded"
                                onClick={addMoreFields}
                            >
                                Add More
                            </button>
                        )}
                    </div>


                    <div className="mb-6 mt-4">
                        <div className='text-black flex justify-center mt-4 mb-4'>
                            <button className="text-[15px] w-[250px] bg-black text-white px-6 py-3 rounded">
                                Experience Certificate
                            </button>
                        </div>

                        <div className="text-black mt-4 flex-wrap flex justify-center gap-6 md:text-[19px]">

                            {experience.map((Image, index) => (
                                <div className='w-20  ' key={index}>
                                    <div className="h-[80px] border-2 border-dashed border-gray-400 p-[1px] rounded-lg mb-2 flex justify-center items-center">
                                        {Image && Image.url ? (
                                            <img
                                                src={Image.url}
                                                alt={Image.name || "Image not available"}
                                                className="w-full h-full object-cover rounded-sm"
                                            />
                                        ) : (
                                            <FaPlus className="text-gray-300 text-[45px]" />
                                        )}

                                    </div>
                                    <button
                                        className="text-blue-500"
                                        onClick={() => document.getElementById(`experinecInput${index}`).click()}
                                    >
                                        Upload Document
                                    </button>
                                    <input
                                        type="file"
                                        id={`experinecInput${index}`}
                                        className="hidden"
                                        disabled={isdiverx && !isEditing}
                                        accept="image/*"
                                        onChange={(e) => handleFileChange(e, index)}
                                    />
                                </div>
                            ))}
                            <div className='w-24 flex justify-center items-center'>
                                <div
                                    className="text-blue-500 underline rounded-lg mb-2 flex justify-center items-center cursor-pointer"
                                    onClick={addMoreExperience}
                                // disabled={isdiverx && !isEditing}
                                >
                                    Add More
                                </div>
                            </div>
                        </div>


                    </div>

                    <div className='text-black flex justify-center mt-4'>
                        <button className="text-[15px] w-[250px] bg-black text-white px-6 py-3 rounded">
                            Achievements/Appreciations
                        </button>
                    </div>
                    <div className="text-black mt-4 flex-wrap flex justify-center gap-6 md:text-[19px]">

                        {documentImages.map((docImage, index) => (
                            <div className='w-20  ' key={index}>
                                <div className="h-[80px] border-2 border-dashed border-gray-400 p-[1px] rounded-lg mb-2 flex justify-center items-center">
                                    {docImage && docImage.url ? (
                                        <img
                                            src={docImage.url}
                                            alt={docImage.name || "Image not available"}
                                            className="w-full h-full object-cover rounded-sm"
                                        />
                                    ) : (
                                        <FaPlus className="text-gray-300 text-[45px]" />
                                    )}

                                </div>
                                <button
                                    className="text-blue-500"
                                    onClick={() => document.getElementById(`documentInput${index}`).click()}
                                >
                                    Upload Document
                                </button>
                                <input
                                    type="file"
                                    id={`documentInput${index}`}
                                    className="hidden"
                                    accept="image/*"
                                    disabled={isdiverx && !isEditing}
                                    onChange={(e) => handleFileChange(e, index)}
                                />
                            </div>
                        ))}
                        <div className='w-24  flex justify-center items-center'>
                            <div
                                className="text-blue-500 underline rounded-lg mb-2 flex justify-center items-center cursor-pointer"
                                onClick={addMoreDocuments}
                            >
                                Add More
                            </div>
                        </div>
                    </div>

                    <div className="text-black text-[19px] flex justify-center gap-10 mt-4">
                        <button
                            onClick={handleDiscard}
                            className="bg-white border border-gray-300 text-gray-700 p-2 rounded px-4 py-2"
                        >
                            Clear
                        </button>
                        {isdiverx && (
                            <button className={`${isEditing ? "hidden" : "flex"} bg-black border border-gray-300 text-white p-2 rounded px-4 py-2`}
                                onClick={() => {
                                    setIsEditing(true);
                                }}> Edit </button>
                        )}
                        {(isEditing || isAdmin) && (
                            <button
                                onClick={handleSubmit}
                                className="bg-orange-500 text-[19px] text-white p-2 rounded px-4 py-2"
                            >
                                {isEdit ? 'Update Driver' : 'Add Driver'}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default isAuth(NewDiver);