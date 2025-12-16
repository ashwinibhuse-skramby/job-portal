import React, { useRef, useEffect, useState } from "react"; // useState import kara
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useReactToPrint } from "react-to-print";
import { Download, ChevronLeft } from "lucide-react";
// 💡 NOTE: Assume useAuth hook provides 'isPremiumUser' status
// import { useAuth } from "../../context/AuthContext"; 

import TemplateRenderer from "../../components/TemplateRenderer";
import templates from "../../data/resumeTemplates.json";

export default function ResumePreview() {
    const location = useLocation();
    const navigate = useNavigate();
    const { templateId } = useParams();
    // const { isPremiumUser } = useAuth(); // Assume you have a way to check premium status

    // ⭐ नवीन state: प्रीमियम Modal साठी 
    const [showPremiumModal, setShowPremiumModal] = useState(false);

    // ⭐ DUMMY Premium Status (तुम्ही तुमच्या Auth Context मधून वास्तविक स्थिती वापरा)
    const isPremiumUser = false; // <<< ⭐ इथे 'false' सेट केल्यामुळे Modal दिसेल ⭐

    const componentRef = useRef(null);
    const formData = location.state?.formData;
    const selectedTemplate = templates.find(t => t.id === templateId);

    const handlePrint = useReactToPrint({
        content: () => componentRef.current,
        documentTitle: `${formData?.personal?.fullName || "Resume"}`,
        removeAfterPrint: true,
        pageStyle: `
      @page { size: A4; margin: 0; }
      body { -webkit-print-color-adjust: exact; }
    `
    });

    // ⭐ नवीन function: डाऊनलोड बटन क्लिक झाल्यावर कॉल करायचे 
    const handleDownloadClick = () => {
        if (!isReady) return;

        if (isPremiumUser) {
            handlePrint(); // Premium user can download
        } else {
            setShowPremiumModal(true); // Open premium gate
        }
    };

    useEffect(() => {
        if (!componentRef.current) {
            console.warn("Resume ref not ready yet");
        }
    }, []);

    const isReady =
        formData &&
        formData.personal &&
        formData.personal.fullName &&
        formData.summary;

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            {/* Header */}
            <div className="flex justify-between items-center max-w-5xl mx-auto mb-6">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-200 rounded"
                >
                    <ChevronLeft size={18} /> Edit
                </button>

                <h1 className="font-bold text-xl">
                    Resume Preview – {selectedTemplate?.name}
                </h1>

                <button
                    onClick={handleDownloadClick} // ⭐ हे function आता handleDownloadClick ला कॉल करेल 
                    disabled={!isReady}
                    className={`flex items-center gap-2 px-6 py-2 rounded text-white ${isReady
                            ? "bg-green-600 hover:bg-green-700"
                            : "bg-gray-400 cursor-not-allowed"
                        }`}
                >
                    <Download size={18} /> Download PDF
                </button>
            </div>

            {/* Resume */}
            <div className="flex justify-center">
                <div style={{ width: "210mm", minHeight: "297mm" }}>
                    <TemplateRenderer
                        ref={componentRef}
                        data={formData}
                        templateId={templateId}
                    />
                </div>
            </div>

            {!isReady && (
                <p className="text-center mt-4 text-yellow-700">
                    ⚠️ Please enter Full Name & Summary to enable PDF download
                </p>
            )}

            {/* ⭐ Premium Required Modal - New Component */}
            {showPremiumModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-sm shadow-xl">
                        <h2 className="text-xl font-semibold mb-3 text-center text-blue-600">
                            Unlock Premium Download
                        </h2>

                        <p className="text-gray-700 text-center mb-5">
                            This feature requires a Premium Subscription. Upgrade now to download your resume!
                        </p>

                        <div className="flex justify-center gap-3">
                            <button
                                onClick={() => setShowPremiumModal(false)}
                                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                            >
                                Close
                            </button>
                            <button
                                onClick={() => {
                                    
                                    navigate("/upgrade-premium");
                                    setShowPremiumModal(false);
                                }}
                                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                            >
                                Go Premium
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}