"use client";
import BackButton from "@/components/BackButton/BackButton";
import OrderList from "../component/orderdatafetched";
import style from "../component/profile.module.scss";
import { useState } from "react";

const Applications = () => {
  const [, setHasOrders] = useState(false);

  return (
    <>
      <div className={style.topHeader} id={style.allApplications}>
        <BackButton />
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
