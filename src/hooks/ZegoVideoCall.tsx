/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/exhaustive-deps */
// import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";
// import { useEffect, useRef, useState } from "react";
// import { useNavigate } from "react-router";
// import Modal from "../components/ui/Modal";
// import { Appointment } from "../utils/types";
// import { Review } from "../components/modals/Review";

// type Prop = {
//   userID: string;
//   username: string | undefined;
//   patientToken?: string;
//   selectedAppointment: Appointment;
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
//   const containerRef = useRef<HTMLDivElement | null>(null);
//   const roomID = getUrlParams().get("roomID");
//   const [reviewModal, setReviewModal] = useState(false);

//   const toggleReviewModal = () => {
//     setReviewModal(!reviewModal);
//   };

//   useEffect(() => {
//     if (!roomID || !userID || !username) {
//       console.error("Missing required fields:", { roomID, userID, username });
//       return;
//     }

//     const appID = 576590338;
//     const serverSecret = "77545aebf428ee6ca2b4d6e6842b5729";

//     const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
//       appID,
//       serverSecret,
//       roomID,
//       userID,
//       username
//     );

//     const zp = ZegoUIKitPrebuilt.create(kitToken);

//     // Delay joinRoom until the container is mounted
//     requestAnimationFrame(() => {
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
//           maxUsers: 2,
//           onReturnToHomeScreenClicked: () =>
//             navigate("/dashboard/appointments"),
//           showPreJoinView: false,
//           showRoomTimer: true,
//           onLeaveRoom: () => {
//             zp?.destroy();
//             toggleReviewModal();
//             window.history.replaceState(null, "", window.location.pathname);
//           },
//         });
//       } else {
//         console.error("Zego container ref is null");
//       }
//     });

//     return () => {
//       zp?.destroy();
//     };
//   }, [roomID, userID, username]);

//   return (
//     <>
//       <div
//         ref={containerRef}
//         style={{
//           width: "100%",
//           height: "100%",
//           display: "flex",
//           flexDirection: "column",
//           overflow: "hidden",
//         }}
//       />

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
}: // toggleModal,
Prop) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const zpRef = useRef<any>(null); // To store the Zego instance
  const roomID = getUrlParams().get("roomID");
  const [reviewModal, setReviewModal] = useState(false);

  const toggleReviewModal = () => {
    triggerToggleUpcomingDetails(dispatch);
    setReviewModal(!reviewModal);
  };
  console.log(reviewModal);
  useEffect(() => {
    if (!roomID || !userID || !username) {
      console.error("Missing required fields:", { roomID, userID, username });
      return;
    }

    // const appID = 576590338;
    // const serverSecret = "77545aebf428ee6ca2b4d6e6842b5729";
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

    requestAnimationFrame(() => {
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
          maxUsers: 2,
          onReturnToHomeScreenClicked: () =>
            navigate("/dashboard/appointments"),

          showPreJoinView: false,
          showRoomTimer: true,

          // 👇 Main fix: safe cleanup
          onLeaveRoom: () => {
            // Remove roomID from URL first
            window.history.replaceState(null, "", window.location.pathname);

            // Destroy zego instance
            zpRef.current?.destroy();
            zpRef.current = null;

            // Then show review modal
            // setTimeout(() => {

            toggleReviewModal();
            // }, 500);
          },
        });
      } else {
        console.error("Zego container ref is null");
      }
    });

    // Component unmount cleanup
    return () => {
      zpRef.current?.destroy();
      zpRef.current = null;
    };
  }, [roomID, userID, username]);

  return (
    <>
      {/* <div
        ref={containerRef}
        style={{
          // width: "100%",
          // height: "100%",
          width: "100vw",
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      /> */}
      <div
        ref={containerRef}
        className="w-full h-[100vh] flex flex-col overflow-y-auto"
      ></div>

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
