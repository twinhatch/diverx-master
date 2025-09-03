import { useEffect } from "react";
import { useRouter } from "next/router";

const isAuth = (Component) => {
    return function IsAuth(props) {
        const router = useRouter();
        let auth = false;
        let user;
        
        if (typeof window !== "undefined") {
            user = localStorage.getItem("userDetail");
        }
        
        if (user) {
            const u = JSON.parse(user);
            const token = localStorage.getItem("token");
            
            const roleAccess = {
                ADMIN: ['/AllProfile', '/addDriver', '/downloadPdf', '/downloadData'],
                HR: ['/AllProfile', '/downloadPdf'],
                DIVER: ['/addDriver', '/downloadPdf']
            };
            
            // Check if current page is accessible for user's role
            if (token && u?.type) {
                const currentPath = router.pathname;
                if (currentPath === '/') {
                    auth = u.type === 'ADMIN';
                } else {
                    const allowedPages = roleAccess[u.type] || [];
                    const isPathAllowed = allowedPages.includes(currentPath);
                    
                    if (u.type === 'DIVER') {
                        if (currentPath === '/addDriver') {
                            const urlId = router.query.id;
                            auth = urlId === u._id;
                        } else if (currentPath === '/downloadPdf') {
                            auth = true; // Allow DIVER to access downloadPdf
                        }
                    } else {
                        auth = isPathAllowed;
                    }
                }
            }
        }
        
        useEffect(() => {
            if (router.isReady) {
                if (!auth) {
                    localStorage.clear();
                    router.replace('/login');
                }
            }
        }, [router.isReady, auth]);
        
        return <Component {...props} />;
    };
};

export default isAuth;