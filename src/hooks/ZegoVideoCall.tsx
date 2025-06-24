/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/exhaustive-deps */

// import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";
// import { useEffect, useRef, useState } from "react";
// import { useNavigate } from "react-router";
// import Modal from "../components/ui/Modal";
// import { Appointment } from "../utils/types";
// import { Review } from "../components/modals/Review";
// import { useDispatch } from "react-redux";
// import { triggerToggleUpcomingDetails } from "../utils/toggleFunctions";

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

// async function checkPermissions() {
//   try {
//     const stream = await navigator.mediaDevices.getUserMedia({
//       audio: true,
//       video: true,
//     });
//     stream.getTracks().forEach((track) => track.stop()); // Clean up
//     return true;
//   } catch (error) {
//     console.error("Permission denied:", error);
//     alert(
//       "Camera/microphone access is required for the call. Please enable permissions."
//     );
//     return false;
//   }
// }

// // export default function ZegoVideoCall({
// //   userID,
// //   username,
// //   selectedAppointment,
// // }: Prop) {
// //   const navigate = useNavigate();
// //   const dispatch = useDispatch();
// //   const containerRef = useRef<HTMLDivElement | null>(null);
// //   const zpRef = useRef<any>(null); // To store the Zego instance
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

// //     requestAnimationFrame(() => {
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
// //           turnOnMicrophoneWhenJoining: true, // Forces mic permission request
// //           turnOnCameraWhenJoining: true, // Forces camera permission request
// //           maxUsers: 2,
// //           onReturnToHomeScreenClicked: () =>
// //             navigate("/dashboard/appointments"),

// //           showPreJoinView: false,
// //           showRoomTimer: true,

// //           // 👇 Main fix: safe cleanup
// //           onLeaveRoom: () => {
// //             // Remove roomID from URL first
// //             window.history.replaceState(null, "", window.location.pathname);

// //             // Destroy zego instance
// //             zpRef.current?.destroy();
// //             zpRef.current = null;

// //             // Then show review modal
// //             // setTimeout(() => {

// //             toggleReviewModal();
// //             // }, 500);
// //           },
// //         });
// //       } else {
// //         console.error("Zego container ref is null");
// //       }
// //     });

// //     // Component unmount cleanup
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

//   const toggleReviewModal = () => {
//     triggerToggleUpcomingDetails(dispatch);
//     setReviewModal(!reviewModal);
//   };

//   useEffect(() => {
//     if (!roomID || !userID || !username) {
//       console.error("Missing required fields:", { roomID, userID, username });
//       return;
//     }

//     // 👇 New: Async function to handle permissions + Zego init
//     const initializeCall = async () => {
//       const hasPermissions = await checkPermissions();
//       if (!hasPermissions) {
//         navigate("/dashboard/appointments"); // Redirect if permissions denied
//         return;
//       }

//       const appID = Number(import.meta.env.VITE_APP_ID);
//       const serverSecret = import.meta.env.VITE_SERVER_SECRET;

//       const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
//         appID,
//         serverSecret,
//         roomID,
//         userID,
//         username
//       );

//       const zp = ZegoUIKitPrebuilt.create(kitToken);
//       zpRef.current = zp;

//       if (containerRef.current) {
//         zp.joinRoom({
//           container: containerRef.current,
//           sharedLinks: [
//             {
//               name: "Personal link",
//               url:
//                 window.location.protocol +
//                 "//" +
//                 window.location.host +
//                 window.location.pathname +
//                 "?roomID=" +
//                 roomID,
//             },
//           ],
//           scenario: {
//             mode: ZegoUIKitPrebuilt.GroupCall,
//           },
//           turnOnMicrophoneWhenJoining: true,
//           turnOnCameraWhenJoining: true,
//           maxUsers: 2,
//           onReturnToHomeScreenClicked: () =>
//             navigate("/dashboard/appointments"),
//           showPreJoinView: false,
//           showRoomTimer: true,
//           onLeaveRoom: () => {
//             window.history.replaceState(null, "", window.location.pathname);
//             zpRef.current?.destroy();
//             toggleReviewModal();
//           },
//         });
//       }
//     };

//     requestAnimationFrame(initializeCall); // 👈 Updated

//     return () => {
//       zpRef.current?.destroy();
//       zpRef.current = null;
//     };
//   }, [roomID, userID, username]);

//   return (
//     <>
//       <div
//         ref={containerRef}
//         className="w-full h-[100vh] flex flex-col overflow-y-auto"
//       ></div>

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

import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import Modal from "../components/ui/Modal";
import { Appointment } from "../utils/types";
import { Review } from "../components/modals/Review";
import { useDispatch } from "react-redux";
import { triggerToggleUpcomingDetails } from "../utils/toggleFunctions";

type Prop = {
  userID: string;
  username: string | undefined;
  token?: string;
  selectedAppointment: Appointment;
  toggleModal: () => void;
};

function getUrlParams(url = window.location.href) {
  const urlStr = url.split("?")[1];
  return new URLSearchParams(urlStr);
}

export default function ZegoVideoCall({
  userID,
  username,
  selectedAppointment,
}: Prop) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const zpRef = useRef<any>(null);
  const roomID = getUrlParams().get("roomID");
  const [reviewModal, setReviewModal] = useState(false);
  const [permissionsGranted, setPermissionsGranted] = useState(false); // 👈 New state

  const toggleReviewModal = () => {
    triggerToggleUpcomingDetails(dispatch);
    setReviewModal(!reviewModal);
  };

  // 👇 New: Handle permissions check on button click
  const handleStartCall = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: true,
      });
      stream.getTracks().forEach((track) => track.stop()); // Clean up
      setPermissionsGranted(true);
    } catch (error) {
      alert(
        "Camera/microphone access is required. Please enable permissions in your browser."
      );
      console.error("Permission error:", error);
    }
  };

  // 👇 Initialize Zego only after permissions are granted
  useEffect(() => {
    if (!permissionsGranted || !roomID || !userID || !username) return;

    const appID = Number(import.meta.env.VITE_APP_ID);
    const serverSecret = import.meta.env.VITE_SERVER_SECRET;

    const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
      appID,
      serverSecret,
      roomID,
      userID,
      username
    );

    const zp = ZegoUIKitPrebuilt.create(kitToken);
    zpRef.current = zp;

    if (containerRef.current) {
      zp.joinRoom({
        container: containerRef.current,
        sharedLinks: [
          {
            name: "Personal link",
            url:
              window.location.protocol +
              "//" +
              window.location.host +
              window.location.pathname +
              "?roomID=" +
              roomID,
          },
        ],
        scenario: {
          mode: ZegoUIKitPrebuilt.GroupCall,
        },
        turnOnMicrophoneWhenJoining: true,
        turnOnCameraWhenJoining: true,
        maxUsers: 2,
        onReturnToHomeScreenClicked: () => navigate("/dashboard/appointments"),
        showPreJoinView: false,
        showRoomTimer: true,
        // onLeaveRoom: () => {
        //   window.history.replaceState(null, "", window.location.pathname);
        //   zpRef.current?.destroy();
        //   toggleReviewModal();
        // },
        onLeaveRoom: () => {
          // 1. First destroy Zego instance
          if (zpRef.current) {
            zpRef.current.destroy();
            zpRef.current = null;
          }

          // 2. Then update URL state
          window.history.replaceState(null, "", window.location.pathname);

          // 3. Finally trigger modal/navigation
          toggleReviewModal();
        },
      });
    }

    return () => {
      // zpRef.current?.destroy();
      // zpRef.current = null;
      if (zpRef.current) {
        zpRef.current.destroy();
        zpRef.current = null;
      }
    };
  }, [permissionsGranted, roomID, userID, username]);

  return (
    <>
      {!permissionsGranted ? (
        // 👇 Pre-call screen with permission button
        <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
          <h1 className="text-2xl font-bold mb-4">Ready to Join the Call?</h1>
          <button
            onClick={handleStartCall}
            className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition"
          >
            Start Call
          </button>
          <p className="mt-4 text-gray-600">
            You'll need to allow camera and microphone access.
          </p>
        </div>
      ) : (
        // 👇 Zego UI container (only shown after permissions)
        <div
          ref={containerRef}
          className="w-full h-[100vh] flex flex-col overflow-y-auto"
        ></div>
      )}

      <Modal show={reviewModal} toggleModal={toggleReviewModal}>
        <div className="p-4">
          <Review
            details={selectedAppointment}
            toggleModal={toggleReviewModal}
          />
        </div>
      </Modal>
    </>
  );
}

// import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";
// import { useEffect, useRef, useState } from "react";
// import { useNavigate } from "react-router";
// import Modal from "../components/ui/Modal";
// import { Appointment } from "../utils/types";
// import { Review } from "../components/modals/Review";
// import { useDispatch } from "react-redux";
// import { triggerToggleUpcomingDetails } from "../utils/toggleFunctions";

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
//   const [permissionError, setPermissionError] = useState(false);
//   const [retryCount, setRetryCount] = useState(0);
//   const [isMobile] = useState(/Android|iPhone|iPad/i.test(navigator.userAgent));

//   const toggleReviewModal = () => {
//     triggerToggleUpcomingDetails(dispatch);
//     setReviewModal(!reviewModal);
//   };

//   const handleStartCall = async () => {
//     try {
//       const stream = await navigator.mediaDevices.getUserMedia({
//         audio: true,
//         video: true,
//       });
//       stream.getTracks().forEach(track => track.stop());
//       setPermissionsGranted(true);
//       setPermissionError(false);
//     } catch (error) {
//       setPermissionError(true);
//       setRetryCount(prev => prev + 1);

//       if (retryCount >= 1) {
//         alert(
//           `Please enable permissions manually:\n\n` +
//           `1. Look for the camera/microphone icon (🔴) in your address bar\n` +
//           `2. Click it and select "Always allow"\n` +
//           `3. Refresh this page`
//         );
//       }
//     }
//   };

//   // Auto-trigger permission check on mobile
//   useEffect(() => {
//     if (isMobile) {
//       handleStartCall();
//     }
//   }, []);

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
//           // Cleanup sequence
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
//     };
//   }, [permissionsGranted, roomID, userID, username]);

//   return (
//     <>
//       {!permissionsGranted ? (
//         <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-50">
//           <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-md">
//             <h1 className="text-2xl font-bold text-center mb-6">
//               {permissionError ? "Permission Required" : "Ready to Join Call?"}
//             </h1>

//             {permissionError && (
//               <div className="mb-6 p-4 border-l-4 border-red-500 bg-red-50">
//                 <h2 className="font-semibold text-red-700 mb-2">
//                   We need access to your:
//                 </h2>
//                 <ul className="list-disc pl-5 space-y-1">
//                   <li>Camera</li>
//                   <li>Microphone</li>
//                 </ul>
//                 <div className="mt-3 text-sm">
//                   <p className="font-medium">How to enable:</p>
//                   <ol className="list-decimal pl-5 space-y-1">
//                     <li>Look for the camera/mic icon in your address bar</li>
//                     <li>Click it and select "Always allow"</li>
//                     <li>Click the button below to try again</li>
//                   </ol>
//                 </div>
//               </div>
//             )}

//             <button
//               onClick={handleStartCall}
//               className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition duration-200"
//             >
//               {retryCount > 0 ? "Try Again" : "Start Call"}
//             </button>

//             {retryCount > 1 && (
//               <button
//                 onClick={() => window.location.reload()}
//                 className="w-full mt-3 py-2 px-4 border border-gray-300 rounded-md hover:bg-gray-50 transition duration-200"
//               >
//                 Refresh Page
//               </button>
//             )}

//             {isMobile && (
//               <p className="mt-4 text-sm text-gray-500 text-center">
//                 On mobile devices, you may need to refresh after granting permissions.
//               </p>
//             )}
//           </div>
//         </div>
//       ) : (
//         <div
//           ref={containerRef}
//           className="w-full h-[100vh] flex flex-col overflow-y-auto"
//         />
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
