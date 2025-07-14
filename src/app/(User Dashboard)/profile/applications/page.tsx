"use client";
import BackButton from "@/components/BackButton/BackButton";
import OrderList from "../component/orderdatafetched";
import style from "../component/profile.module.scss";
import { useState } from "react";

const Applications = () => {
  const [, setHasOrders] = useState(false);


  const handleBack = () => {
    const lastVisitedUrl = localStorage.getItem("lastVisitedUrl");
    if (
      lastVisitedUrl &&
      (lastVisitedUrl.endsWith("/post-submission-form") ||

        lastVisitedUrl.endsWith("/post-submission-form/"))
    ) {
      // Go to home if last visited page was postsubmissionform
      window.location.href = "/";
      localStorage.removeItem("lastVisitedUrl");
    } else {
      window.history.back();
    }
  };


  return (
    <>
      <div className={style.topHeader} id={style.allApplications}>
        <BackButton onClick={handleBack}/>
        <span>Applications</span>
      </div>

      <div
        className={`${style.applicationprocesswrapper} ${style.applicationprocesswrapperAll}`}
      >
        <OrderList setHasOrders={setHasOrders} allApplications={true} />
       
      </div>
    </>
  );
};

export default Applications;
