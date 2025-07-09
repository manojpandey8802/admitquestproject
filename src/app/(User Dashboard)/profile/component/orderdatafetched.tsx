import { useEffect, useState } from "react";
import Image from "next/image";
import { useSession } from "next-auth/react";
import style from "../component/profile.module.scss";
import { orderDataFetched } from "../../../../api/services/auth";
import { Order } from "@/ types/type";
import { usePathname } from "next/navigation";
import CollegeLogo from "@/components/LogoErrorHandle";
import applicationViewArrow from "../../../../../public/icons/applicationViewArrow.svg";
import infoIcon from "../../../../../public/icons/couponInfo.svg";
import arrowRightLong from "../../../../../public/icons/arrowright.svg";
import closeButtonIcon from "../../../../../public/icons/closeButton.svg";
import { arrowwhiteright } from "@/constants/images";
import { useGetProfileDetails } from "@/hooks/useProfile";
import { isEducationalDocsFilled, isBasicDetailsFilled, isIdentityDocsFilled } from "@/hooks/useProfile";
import { UploadsState, FormState } from "@/ types/type";


const OrderList = ({
  setHasOrders,
  allApplications,
}: {
  setHasOrders: (value: boolean) => void;
  allApplications: boolean;
}) => {
  const pathname = usePathname();
  const { data: session } = useSession();
  const token = session?.accessToken;
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expandedOrders, setExpandedOrders] = useState<Set<string>>(new Set());
  const [appliedModalOpen, setAppliedModalOpen] = useState(false);
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);
  const { profileForm, uploadedFiles } = useGetProfileDetails();

  // Utility function to check all docs filled
    function isAllDocsFilled(
      profileForm: FormState | null,
      uploadedFiles: UploadsState | null
    ): boolean {
      return (
        !!profileForm &&
        !!uploadedFiles &&
        isBasicDetailsFilled(profileForm, uploadedFiles) &&
        isIdentityDocsFilled(profileForm, uploadedFiles) &&
        isEducationalDocsFilled(uploadedFiles)
      );
    }

    // Utility function to check if no files uploaded
    function noFilesUploaded(uploadedFiles: UploadsState | null | undefined): boolean {
      if (!uploadedFiles) return true;
      return Object.values(uploadedFiles).every(
        (fileObj) => !fileObj?.file && !fileObj?.fileUrl
      );
    }

    // Memoized values
    const allDocsFilled = isAllDocsFilled(profileForm, uploadedFiles);
    const isFormIncomplete = !allDocsFilled;
    const showNextStepByDefault = noFilesUploaded(uploadedFiles);


  const togglePaymentSummary = (orderId: string) => {
    setExpandedOrders((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(orderId)) {
        newSet.delete(orderId);
      } else {
        newSet.add(orderId);
      }
      return newSet;
    });
  };

  const handleViewAllPrograms = (appId: string) => {
    setSelectedAppId(appId);
    setAppliedModalOpen(true);
  };

  const handleCloseAppliedModal = () => {
    setAppliedModalOpen(false);
    setSelectedAppId(null);
  };

  useEffect(() => {
    const fetchOrders = async () => {
      if (!token) return;

      try {
        const { success, data, message } = await orderDataFetched(token);

        if (!success) {
          setError(message || "Failed to fetch orders.");
          return;
        }

        if (Array.isArray(data)) {
          setOrders(data);
          setHasOrders(data.length > 0);
        } else {
          setError("Data format is invalid.");
        }
      } catch (err) {
        console.error(err);
        setError("Error fetching orders.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [token, setHasOrders]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <>
      <div className={style.applicationprocesswrapper_mid_all}>
        {orders.length === 0 && pathname !== "/" ? (
          <div className={style.noapplicationprocesswrapper_key}>
            <p>No applications received yet.</p>
          </div>
        ) : (
          orders.slice(0, allApplications ? orders.length : 2).map((order) => (
            <div key={order.id} className={style.applicationprocesswrapper_key}>
              <div className={style.applicationStatus}>
                <h4>Application ID:: {order?.order_no || "N/A"}</h4>
               <span className={style.applicationStatus_span}>
                {order.status === "2"
                  ? allDocsFilled
                    ? "Submitted"
                    : "In Progress"
                  : order.status === "1"
                  ? "Awaiting Payment"
                  : "Failed"}
                </span>
                              
              </div>
              {(showNextStepByDefault || isFormIncomplete) && (
                  <div className={style.nextstepwrapper}>
                    <h4>Next Steps</h4>
                    <p>
                      Upload your documents and complete the remaining details to finalise your application.
                    </p>
                    <a href="post-submission-form" className={style.finalizesubmisison_btn}>
                      Finalise Submission
                      <Image
                        src={arrowwhiteright}
                        alt="arrow-right-long"
                        width={18}
                        height={18}
                      />
                    </a>
                  </div>
                )}

              {order.cart?.applications?.map(
                (app) => (
                  (
                    <div
                      key={app.id}
                      className={style.applicationprocesswrapper_mid_card_wrap}
                    >
                      <div className={style.applicationprocesswrapper_mid_card}>
                        <div
                          className={
                            style.applicationprocesswrapper_mid_card_logo
                          }
                        >
                          <CollegeLogo
                            logo={
                              app.institute?.logo ||
                              "/images/collegeDefaultLogo.svg"
                            }
                            name={app.institute?.name}
                            width={50}
                            height={50}
                          />
                        </div>

                        <div
                          className={
                            style.applicationprocesswrapper_mid_card_text
                          }
                        >
                          <h4>{app.institute.name}</h4>
                          <p className={style.locationwrap}>
                            <span className={style.locationIcon}>
                              <Image
                                src="/icons/location-dot-regular1.svg"
                                alt="Location"
                                width={12}
                                height={12}
                                priority
                              />
                            </span>
                            {app.institute.city_name.name},{" "}
                            {app.institute.state_name.name}
                          </p>
                        </div>
                      </div>
                      <div
                        className={
                          style.applicationprocesswrapper_mid_card_text_program +
                          " " +
                          (app.institutePrograms.length > 2
                            ? ""
                            : style.marginBottom)
                        }
                      >
                        {app.institutePrograms.slice(0, 2).map((program) => {
                          return (
                            <p key={program.id}>
                              {program.institute_course_name}
                            </p>
                          );
                        })}
                      </div>
                      {app.institutePrograms.length > 2 && (
                        <p
                          className={style.viewAllPrograms}
                          onClick={() => handleViewAllPrograms(app.id)}
                        >
                          View All programs{" "}
                          <Image
                            src={arrowRightLong}
                            alt="arrow-right-long"
                            width={18}
                            height={18}
                          />
                        </p>
                      )}

                      {appliedModalOpen && selectedAppId === app.id && (
                        <div id={style.allAppliedProgramsModal}>
                          <div className={style.modalDiv}>
                            <button
                              className={style.closeModalButton}
                              onClick={handleCloseAppliedModal}
                            >
                              <Image
                                src={closeButtonIcon}
                                alt="close"
                                width={20}
                                height={20}
                              />
                            </button>

                            <div className={style.collegeNameLocation}>
                              <CollegeLogo
                                logo={app.institute?.logo}
                                name={app.institute?.name}
                                width={64}
                                height={64}
                              />
                              <div>
                                <p>{app.institute?.name}</p>
                                <span>
                                  {app.institute?.city_name.name},{" "}
                                  {app.institute?.state_name.name}
                                </span>
                              </div>
                            </div>

                            <div className={style.programAndCourseWrap}>
                              <div className={style.choosenCourseNameWrapper}>
                                <div className={style.choosenCourseName}>
                                  <p>Course</p>
                                  <span>{app.course.name}</span>
                                </div>
                              </div>
                              <div className={style.allProgramWrap}>
                                {app.institutePrograms.map((program) => (
                                  <p key={program.id}>
                                    {program.institute_course_name}
                                  </p>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )
                )
              )}

              <div className={style.totalAmountDiv}>
                <p className={style.paymentAmount}>
                  Payment Amount: <strong>₹{order.amount}</strong>
                </p>

                {order.status === "2" && (
                  <span className={style.paid}>Paid</span>
                )}
                {order.status === "1" && (
                  <span className={style.pending}>
                    Pendign
                    <Image src={infoIcon} alt="info" width={12} height={12} />
                  </span>
                )}
                {order.status === "3" && (
                  <span className={style.failed}>Failed</span>
                )}
              </div>

              {order.status === "2" && (
                <>
                  {expandedOrders.has(order.id.toString()) && (
                    <div className={style.paymentSummary}>
                      <p>Payment Summary</p>
                      <div className={style.paymentSummary_wrap}>
                        <div className={style.paymentSummary_wrap_item}>
                          <p>Forms Total</p>
                          <span>₹{order.cart.total_amount}</span>
                        </div>
                        <div className={style.paymentSummary_wrap_item}>
                          <p>Discount</p>
                          <span>₹{order.cart.application_discount_amount}</span>
                        </div>
                        <div className={style.paymentSummary_wrap_item}>
                          <p>Platform Fees</p>
                          <span>
                          {order.cart.platform_fees === order.cart.platform_fees_discount ? (
                            <>
                            <del>₹{order.cart.platform_fees}</del> Free
                            </>
                        ): (
                            <>
                            ₹{order.cart.platform_fees} 
                            </>
                        )}
                            
                            </span>
                        </div>
                        <div className={style.paymentSummary_wrap_item}>
                          <p>
                            <strong>Paid</strong>
                          </p>
                          <span>
                            <strong>₹{order.amount} </strong>
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  <button
                    className={style.viewMoreDetails}
                    onClick={() => togglePaymentSummary(order.id.toString())}
                  >
                    {expandedOrders.has(order.id.toString())
                      ? "Hide details"
                      : "View more details"}
                    <Image
                      src={applicationViewArrow}
                      alt="arrow-right-long"
                      width={22}
                      height={22}
                      className={
                        expandedOrders.has(order.id.toString())
                          ? style.rotatedArrow
                          : ""
                      }
                    />
                  </button>
                </>
              )}
            </div>
          ))
        )}
      </div>
    </>
  );
};

export default OrderList;
