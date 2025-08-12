/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
// /* eslint-disable @typescript-eslint/no-explicit-any */
// /* eslint-disable react-hooks/exhaustive-deps */

// // First
// // import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";
// // import { useEffect, useRef, useState } from "react";
// // import { useNavigate } from "react-router";
// // import Modal from "../components/ui/Modal";
// // import { Appointment } from "../utils/types";
// // import { Review } from "../components/modals/Review";
// // import { useDispatch } from "react-redux";
// // import { triggerToggleUpcomingDetails } from "../utils/toggleFunctions";

// // type Prop = {
// //   userID: string;
// //   username: string | undefined;
// //   token?: string;
// //   selectedAppointment: Appointment;
// //   toggleModal: () => void;
// // };

// // function getUrlParams(url = window.location.href) {
// //   const urlStr = url.split("?")[1];
// //   return new URLSearchParams(urlStr);
// // }

// // async function checkPermissions() {
// //   try {
// //     const stream = await navigator.mediaDevices.getUserMedia({
// //       audio: true,
// //       video: true,
// //     });
// //     stream.getTracks().forEach((track) => track.stop()); // Clean up
// //     return true;
// //   } catch (error) {
// //     console.error("Permission denied:", error);
// //     alert(
// //       "Camera/microphone access is required for the call. Please enable permissions."
// //     );
// //     return false;
// //   }
// // }

// // // export default function ZegoVideoCall({
// // //   userID,
// // //   username,
// // //   selectedAppointment,
// // // }: Prop) {
// // //   const navigate = useNavigate();
// // //   const dispatch = useDispatch();
// // //   const containerRef = useRef<HTMLDivElement | null>(null);
// // //   const zpRef = useRef<any>(null); // To store the Zego instance
// // //   const roomID = getUrlParams().get("roomID");
// // //   const [reviewModal, setReviewModal] = useState(false);

// // //   const toggleReviewModal = () => {
// // //     triggerToggleUpcomingDetails(dispatch);
// // //     setReviewModal(!reviewModal);
// // //   };

// // //   useEffect(() => {
// // //     if (!roomID || !userID || !username) {
// // //       console.error("Missing required fields:", { roomID, userID, username });
// // //       return;
// // //     }

// // //     const appID = Number(import.meta.env.VITE_APP_ID);
// // //     const serverSecret = import.meta.env.VITE_SERVER_SECRET;

// // //     const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
// // //       appID,
// // //       serverSecret,
// // //       roomID,
// // //       userID,
// // //       username
// // //     );

// // //     const zp = ZegoUIKitPrebuilt.create(kitToken);
// // //     zpRef.current = zp;

// // //     requestAnimationFrame(() => {
// // //       if (containerRef.current) {
// // //         zp.joinRoom({
// // //           container: containerRef.current,
// // //           sharedLinks: [
// // //             {
// // //               name: "Personal link",
// // //               url:
// // //                 window.location.protocol +
// // //                 "//" +
// // //                 window.location.host +
// // //                 window.location.pathname +
// // //                 "?roomID=" +
// // //                 roomID,
// // //             },
// // //           ],
// // //           scenario: {
// // //             mode: ZegoUIKitPrebuilt.GroupCall,
// // //           },
// // //           turnOnMicrophoneWhenJoining: true, // Forces mic permission request
// // //           turnOnCameraWhenJoining: true, // Forces camera permission request
// // //           maxUsers: 2,
// // //           onReturnToHomeScreenClicked: () =>
// // //             navigate("/dashboard/appointments"),

// // //           showPreJoinView: false,
// // //           showRoomTimer: true,

// // //           // 👇 Main fix: safe cleanup
// // //           onLeaveRoom: () => {
// // //             // Remove roomID from URL first
// // //             window.history.replaceState(null, "", window.location.pathname);

// // //             // Destroy zego instance
// // //             zpRef.current?.destroy();
// // //             zpRef.current = null;

// // //             // Then show review modal
// // //             // setTimeout(() => {

// // //             toggleReviewModal();
// // //             // }, 500);
// // //           },
// // //         });
// // //       } else {
// // //         console.error("Zego container ref is null");
// // //       }
// // //     });

// // //     // Component unmount cleanup
// // //     return () => {
// // //       zpRef.current?.destroy();
// // //       zpRef.current = null;
// // //     };
// // //   }, [roomID, userID, username]);

// // //   return (
// // //     <>
// // //       <div
// // //         ref={containerRef}
// // //         className="w-full h-[100vh] flex flex-col overflow-y-auto"
// // //       ></div>

// // //       <Modal show={reviewModal} toggleModal={toggleReviewModal}>
// // //         <div className="p-4">
// // //           <Review
// // //             details={selectedAppointment}
// // //             toggleModal={toggleReviewModal}
// // //           />
// // //         </div>
// // //       </Modal>
// // //     </>
// // //   );
// // // }

// // export default function ZegoVideoCall({
// //   userID,
// //   username,
// //   selectedAppointment,
// // }: Prop) {
// //   const navigate = useNavigate();
// //   const dispatch = useDispatch();
// //   const containerRef = useRef<HTMLDivElement | null>(null);
// //   const zpRef = useRef<any>(null);
// //   const roomID = getUrlParams().get("roomID");
// //   const [reviewModal, setReviewModal] = useState(false);

// //   const toggleReviewModal = () => {
// //     triggerToggleUpcomingDetails(dispatch);
// //     setReviewModal(!reviewModal);
// //   };

// //   useEffect(() => {
// //     if (!roomID || !userID || !username) {
// //       console.error("Missing required fields:", { roomID, userID, username });
// //       return;
// //     }

// //     // 👇 New: Async function to handle permissions + Zego init
// //     const initializeCall = async () => {
// //       const hasPermissions = await checkPermissions();
// //       if (!hasPermissions) {
// //         navigate("/dashboard/appointments"); // Redirect if permissions denied
// //         return;
// //       }

// //       const appID = Number(import.meta.env.VITE_APP_ID);
// //       const serverSecret = import.meta.env.VITE_SERVER_SECRET;

// //       const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
// //         appID,
// //         serverSecret,
// //         roomID,
// //         userID,
// //         username
// //       );

// //       const zp = ZegoUIKitPrebuilt.create(kitToken);
// //       zpRef.current = zp;

// //       if (containerRef.current) {
// //         zp.joinRoom({
// //           container: containerRef.current,
// //           sharedLinks: [
// //             {
// //               name: "Personal link",
// //               url:
// //                 window.location.protocol +
// //                 "//" +
// //                 window.location.host +
// //                 window.location.pathname +
// //                 "?roomID=" +
// //                 roomID,
// //             },
// //           ],
// //           scenario: {
// //             mode: ZegoUIKitPrebuilt.GroupCall,
// //           },
// //           turnOnMicrophoneWhenJoining: true,
// //           turnOnCameraWhenJoining: true,
// //           maxUsers: 2,
// //           onReturnToHomeScreenClicked: () =>
// //             navigate("/dashboard/appointments"),
// //           showPreJoinView: false,
// //           showRoomTimer: true,
// //           onLeaveRoom: () => {
// //             window.history.replaceState(null, "", window.location.pathname);
// //             zpRef.current?.destroy();
// //             toggleReviewModal();
// //           },
// //         });
// //       }
// //     };

// //     requestAnimationFrame(initializeCall); // 👈 Updated

// //     return () => {
// //       zpRef.current?.destroy();
// //       zpRef.current = null;
// //     };
// //   }, [roomID, userID, username]);

// //   return (
// //     <>
// //       <div
// //         ref={containerRef}
// //         className="w-full h-[100vh] flex flex-col overflow-y-auto"
// //       ></div>

// //       <Modal show={reviewModal} toggleModal={toggleReviewModal}>
// //         <div className="p-4">
// //           <Review
// //             details={selectedAppointment}
// //             toggleModal={toggleReviewModal}
// //           />
// //         </div>
// //       </Modal>
// //     </>
// //   );
// // }

// // Without minimization
// // import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";
// // import { useEffect, useRef, useState } from "react";
// // import { useNavigate } from "react-router";
// // import Modal from "../components/ui/Modal";
// // import { Appointment } from "../utils/types";
// // import { Review } from "../components/modals/Review";
// // import { useDispatch } from "react-redux";
// // import { triggerToggleUpcomingDetails } from "../utils/toggleFunctions";

// // type Prop = {
// //   userID: string;
// //   username: string | undefined;
// //   token?: string;
// //   selectedAppointment: Appointment;
// //   toggleModal: () => void;
// // };

// // function getUrlParams(url = window.location.href) {
// //   const urlStr = url.split("?")[1];
// //   return new URLSearchParams(urlStr);
// // }

// // export default function ZegoVideoCall({
// //   userID,
// //   username,
// //   selectedAppointment,
// // }: Prop) {
// //   const navigate = useNavigate();
// //   const dispatch = useDispatch();
// //   const containerRef = useRef<HTMLDivElement | null>(null);
// //   const zpRef = useRef<any>(null);
// //   const roomID = getUrlParams().get("roomID");
// //   const [reviewModal, setReviewModal] = useState(false);
// //   const [permissionsGranted, setPermissionsGranted] = useState(false); // 👈 New state

// //   const toggleReviewModal = () => {
// //     triggerToggleUpcomingDetails(dispatch);
// //     setReviewModal(!reviewModal);
// //   };

// //   // 👇 New: Handle permissions check on button click
// //   const handleStartCall = async () => {
// //     try {
// //       const stream = await navigator.mediaDevices.getUserMedia({
// //         audio: true,
// //         video: true,
// //       });
// //       stream.getTracks().forEach((track) => track.stop()); // Clean up
// //       setPermissionsGranted(true);
// //     } catch (error) {
// //       alert(
// //         "Camera/microphone access is required. Please enable permissions in your browser."
// //       );
// //       console.error("Permission error:", error);
// //     }
// //   };

// //   // 👇 Initialize Zego only after permissions are granted
// //   useEffect(() => {
// //     if (!permissionsGranted || !roomID || !userID || !username) return;

// //     const appID = Number(import.meta.env.VITE_APP_ID);
// //     const serverSecret = import.meta.env.VITE_SERVER_SECRET;

// //     const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
// //       appID,
// //       serverSecret,
// //       roomID,
// //       userID,
// //       username
// //     );

// //     const zp = ZegoUIKitPrebuilt.create(kitToken);
// //     zpRef.current = zp;

// //     if (containerRef.current) {
// //       zp.joinRoom({
// //         container: containerRef.current,
// //         sharedLinks: [
// //           {
// //             name: "Personal link",
// //             url:
// //               window.location.protocol +
// //               "//" +
// //               window.location.host +
// //               window.location.pathname +
// //               "?roomID=" +
// //               roomID,
// //           },
// //         ],
// //         scenario: {
// //           mode: ZegoUIKitPrebuilt.GroupCall,
// //         },
// //         turnOnMicrophoneWhenJoining: true,
// //         turnOnCameraWhenJoining: true,
// //         maxUsers: 2,
// //         onReturnToHomeScreenClicked: () => navigate("/dashboard/appointments"),
// //         showPreJoinView: false,
// //         showRoomTimer: true,
// //         // onLeaveRoom: () => {
// //         //   window.history.replaceState(null, "", window.location.pathname);
// //         //   zpRef.current?.destroy();
// //         //   toggleReviewModal();
// //         // },
// //         onLeaveRoom: () => {
// //           // 1. First destroy Zego instance
// //           if (zpRef.current) {
// //             zpRef.current.destroy();
// //             zpRef.current = null;
// //           }

// //           // 2. Then update URL state
// //           window.history.replaceState(null, "", window.location.pathname);

// //           // 3. Finally trigger modal/navigation
// //           toggleReviewModal();
// //         },
// //       });
// //     }

// //     return () => {
// //       // zpRef.current?.destroy();
// //       // zpRef.current = null;
// //       if (zpRef.current) {
// //         zpRef.current.destroy();
// //         zpRef.current = null;
// //       }
// //     };
// //   }, [permissionsGranted, roomID, userID, username]);

// //   return (
// //     <>
// //       {!permissionsGranted ? (
// //         // 👇 Pre-call screen with permission button
// //         <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
// //           <h1 className="text-2xl font-bold mb-4">Ready to Join the Call?</h1>
// //           <button
// //             onClick={handleStartCall}
// //             className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition"
// //           >
// //             Start Call
// //           </button>
// //           <p className="mt-4 text-gray-600">
// //             You'll need to allow camera and microphone access.
// //           </p>
// //         </div>
// //       ) : (
// //         // 👇 Zego UI container (only shown after permissions)
// //         <div
// //           ref={containerRef}
// //           className="w-full h-[100vh] flex flex-col overflow-y-auto"
// //         ></div>
// //       )}

// //       <Modal show={reviewModal} toggleModal={toggleReviewModal}>
// //         <div className="p-4">
// //           <Review
// //             details={selectedAppointment}
// //             toggleModal={toggleReviewModal}
// //           />
// //         </div>
// //       </Modal>
// //     </>
// //   );
// // }

// // With minimization

// import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";
// import { useEffect, useRef, useState } from "react";
// import { useNavigate } from "react-router";
// import Modal from "../components/ui/Modal";
// import { Appointment } from "../utils/types";
// import { Review } from "../components/modals/Review";
// import { useDispatch } from "react-redux";
// import { triggerToggleUpcomingDetails } from "../utils/toggleFunctions";

// // Add these SVG icons at the top of your file
// const MinimizeIcon = ({ className }: { className?: string }) => (
//   <svg className={className} viewBox="0 0 24 24" fill="currentColor">
//     <path d="M20 14H4v-4h16v4z" />
//   </svg>
// );

// const MaximizeIcon = ({ className }: { className?: string }) => (
//   <svg className={className} viewBox="0 0 24 24" fill="currentColor">
//     <path d="M4 4h16v16H4V4zm2 4v10h12V8H6z" />
//   </svg>
// );

// type Prop = {
//   userID: string;
//   username: string | undefined;
//   token?: string;
//   selectedAppointment: Appointment;
//   toggleModal: () => void;
// };

// function getUrlParams(url = window.location.href) {
//   const urlStr = url.split("?")[1];
//   return new URLSearchParams(urlStr);
// }

// export default function ZegoVideoCall({
//   userID,
//   username,
//   selectedAppointment,
// }: Prop) {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const containerRef = useRef<HTMLDivElement | null>(null);
//   const zpRef = useRef<any>(null);
//   const roomID = getUrlParams().get("roomID");
//   const [reviewModal, setReviewModal] = useState(false);
//   const [permissionsGranted, setPermissionsGranted] = useState(false);
//   const [isMinimized, setIsMinimized] = useState(false);
//   const [callDuration, setCallDuration] = useState(0);
//   const timerRef = useRef<NodeJS.Timeout>();

//   const toggleReviewModal = () => {
//     triggerToggleUpcomingDetails(dispatch);
//     setReviewModal(!reviewModal);
//   };

//   const toggleMinimize = () => {
//     setIsMinimized(!isMinimized);
//   };

//   const handleStartCall = async () => {
//     try {
//       const stream = await navigator.mediaDevices.getUserMedia({
//         audio: true,
//         video: true,
//       });
//       stream.getTracks().forEach((track) => track.stop());
//       setPermissionsGranted(true);
//     } catch (error) {
//       alert(
//         "Camera/microphone access is required. Please enable permissions in your browser."
//       );
//       console.error("Permission error:", error);
//     }
//   };

//   // Track call duration
//   useEffect(() => {
//     if (permissionsGranted) {
//       timerRef.current = setInterval(() => {
//         setCallDuration((prev) => prev + 1);
//       }, 1000);
//     }
//     return () => {
//       if (timerRef.current) clearInterval(timerRef.current);
//     };
//   }, [permissionsGranted]);

//   useEffect(() => {
//     if (!permissionsGranted || !roomID || !userID || !username) return;

//     const appID = Number(import.meta.env.VITE_APP_ID);
//     const serverSecret = import.meta.env.VITE_SERVER_SECRET;

//     const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
//       appID,
//       serverSecret,
//       roomID,
//       userID,
//       username
//     );

//     const zp = ZegoUIKitPrebuilt.create(kitToken);
//     zpRef.current = zp;

//     if (containerRef.current) {
//       zp.joinRoom({
//         container: containerRef.current,
//         sharedLinks: [
//           {
//             name: "Personal link",
//             url:
//               window.location.protocol +
//               "//" +
//               window.location.host +
//               window.location.pathname +
//               "?roomID=" +
//               roomID,
//           },
//         ],
//         scenario: {
//           mode: ZegoUIKitPrebuilt.GroupCall,
//         },
//         turnOnMicrophoneWhenJoining: true,
//         turnOnCameraWhenJoining: true,
//         maxUsers: 2,
//         onReturnToHomeScreenClicked: () => navigate("/dashboard/appointments"),
//         showPreJoinView: false,
//         showRoomTimer: true,
//         onLeaveRoom: () => {
//           if (zpRef.current) {
//             zpRef.current.destroy();
//             zpRef.current = null;
//           }
//           window.history.replaceState(null, "", window.location.pathname);
//           toggleReviewModal();
//         },
//       });
//     }

//     return () => {
//       if (zpRef.current) {
//         zpRef.current.destroy();
//         zpRef.current = null;
//       }
//       if (timerRef.current) clearInterval(timerRef.current);
//     };
//   }, [permissionsGranted, roomID, userID, username]);

//   return (
//     <>
//       {!permissionsGranted ? (
//         <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
//           <h1 className="text-2xl font-bold mb-4">Ready to Join the Call?</h1>
//           <button
//             onClick={handleStartCall}
//             className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition"
//           >
//             Start Call
//           </button>
//           <p className="mt-4 text-gray-600">
//             You'll need to allow camera and microphone access.
//           </p>
//         </div>
//       ) : (
//         <div
//           className={`fixed ${
//             isMinimized
//               ? "bottom-4 right-4 w-[320px] h-[180px] rounded-lg shadow-xl z-[1000] bg-black"
//               : "inset-0 w-full h-full bg-black"
//           }`}
//         >
//           {/* Control Button */}
//           <button
//             onClick={toggleMinimize}
//             className={`absolute ${
//               isMinimized
//                 ? "top-2 right-2 bg-white/90"
//                 : "top-4 right-4 bg-black/50"
//             } p-2 rounded-full z-50`}
//           >
//             {isMinimized ? (
//               <MaximizeIcon className="w-5 h-5 text-gray-800" />
//             ) : (
//               <MinimizeIcon className="w-5 h-5 text-white" />
//             )}
//           </button>
//           {/* Video Container with Perfect Scaling */}
//           // absolute inset-0
//           <div
//             ref={containerRef}
//             className={`
//          absolute inset-0 w-full h-full
//             ${isMinimized ? "scale-[0.5] origin-top-left" : "scale-100"}
//           `}
//             style={{
//               transition: "transform 0.2s ease-out",
//               willChange: "transform",
//             }}
//           />
//           {/* Minimized Call Info */}
//           {isMinimized && (
//             // <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2">
//             //   <div className="flex justify-between items-center text-white text-xs">
//             //     <span className="font-medium">Live Call</span>
//             //     <span className="font-mono">
//             //       {Math.floor(callDuration / 60)}:
//             //       {(callDuration % 60).toString().padStart(2, "0")}
//             //     </span>
//             //   </div>
//             // </div>
//             <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-3">
//               <div className="flex justify-between items-center text-white text-sm">
//                 <span className="font-semibold tracking-wide">LIVE CALL</span>
//                 <span className="font-mono text-base font-bold">
//                   {Math.floor(callDuration / 60)}:
//                   {(callDuration % 60).toString().padStart(2, "0")}
//                 </span>
//               </div>
//             </div>
//           )}
//         </div>
//       )}

//       <Modal show={reviewModal} toggleModal={toggleReviewModal}>
//         <div className="p-4">
//           <Review
//             details={selectedAppointment}
//             toggleModal={toggleReviewModal}
//           />
//         </div>
//       </Modal>
//     </>
//   );
// }

// Base version for video preview

import { useEffect, useRef, useState } from "react";
import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";
import { Appointment } from "../utils/types";
import { Sidebar } from "../pages/picture-in-picture/Sidebar";

type Prop = {
  userID: string;
  username: string | undefined;
  token?: string;
  selectedAppointment: Appointment;
  toggleModal: () => void;
  designMode?: boolean;
  toggleSidebar?: () => void; // 👈 Optional toggle passed from parent
};

export default function ZegoVideoCall({
  userID,
  username,
  // token,
  // selectedAppointment,
  toggleModal,
  designMode = false,
}: Prop) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const zpRef = useRef<any>(null);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  useEffect(() => {
    const appID = Number(import.meta.env.VITE_APP_ID);
    const serverSecret = import.meta.env.VITE_SERVER_SECRET;

    const roomID = designMode
      ? "design-room"
      : new URLSearchParams(window.location.search).get("roomID");
    const userIdFinal = designMode ? "designer" : userID;
    const usernameFinal = designMode ? "UI Preview" : username;

    if (!roomID || !userIdFinal || !usernameFinal) return;

    const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
      appID,
      serverSecret,
      roomID,
      userIdFinal,
      usernameFinal
    );

    const zp = ZegoUIKitPrebuilt.create(kitToken);
    zpRef.current = zp;

    if (containerRef.current) {
      zp.joinRoom({
        container: containerRef.current,
        scenario: {
          mode: ZegoUIKitPrebuilt.GroupCall,
        },
        showPreJoinView: designMode,
        turnOnCameraWhenJoining: !designMode,
        turnOnMicrophoneWhenJoining: !designMode,
        showRoomTimer: true,
        maxUsers: 2,
        onLeaveRoom: () => {
          if (!designMode) {
            window.history.replaceState(null, "", window.location.pathname);
            zpRef.current?.destroy();
            zpRef.current = null;
            toggleModal();
          }
        },
      });
    }

    return () => {
      if (zpRef.current) {
        zpRef.current.destroy();
        zpRef.current = null;
      }
    };
  }, [designMode, userID, username]);

  return (
    // <div className="relative w-full h-full">
    //   {/* Floating Toggle Button (only in design mode) */}
    //   {designMode && toggleSidebar && (
    //     <button
    //       onClick={toggleSidebar}
    //       className="absolute top-4 left-4 z-50 bg-white text-gray-800 text-sm font-medium px-3 py-2 rounded-md shadow-md hover:bg-gray-100 transition"
    //     >
    //       Toggle Sidebar
    //     </button>
    //   )}

    //   {/* Zego Container */}
    // <div
    //   ref={containerRef}
    //   className="absolute inset-0 w-full h-full bg-black"
    // />
    // </div>
    <div className="flex h-screen">
      {sidebarOpen && (
        <div className="w-[410px] border-r bg-white flex-shrink-0 overflow-y-auto p-5">
          <Sidebar />
        </div>
      )}

      {/* Zego UI */}
      <div className="flex-1 relative bg-black">
        <div
          ref={containerRef}
          className="absolute inset-0 w-full h-full bg-black"
        />
      </div>
    </div>
  );
}
