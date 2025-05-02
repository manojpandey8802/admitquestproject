import { useEffect, useState } from "react";
import Image from "next/image";
import { useSession } from "next-auth/react";
import style from "../component/profile.module.scss";
import { orderDataFetched } from "../../../../api/services/auth";
import { Order } from "@/ types/type";
import { usePathname } from 'next/navigation';
import CollegeLogo from "@/components/LogoErrorHandle";
import applicationViewArrow from "../../../../../public/icons/applicationViewArrow.svg";




const OrderList = ({ setHasOrders, allApplications }: { setHasOrders: (value: boolean) => void, allApplications: boolean }) => {
const pathname = usePathname();
  const { data: session } = useSession();
  const token = session?.accessToken;
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expandedOrders, setExpandedOrders] = useState<Set<string>>(new Set());

  const togglePaymentSummary = (orderId: string) => {
    setExpandedOrders(prev => {
      const newSet = new Set(prev);
      if (newSet.has(orderId)) {
        newSet.delete(orderId);
      } else {
        newSet.add(orderId);
      }
      return newSet;
    });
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
            
            <h4>Application ID:: {order?.order_no || "N/A"}</h4>

            {order.cart?.applications?.map((app) => (
              <div
                key={app.id}
                className={style.applicationprocesswrapper_mid_card_wrap}
              >
                <div className={style.applicationprocesswrapper_mid_card}>
                  <div className={style.applicationprocesswrapper_mid_card_logo}>
                    <CollegeLogo
                    logo={app.institute?.logo || "/images/collegeDefaultLogo.svg"}
                    name={app.institute?.name}
                    width={50}
                    height={50}
                    />
                  </div>

                  <div className={style.applicationprocesswrapper_mid_card_text}>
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
                      {app.institute.city_name.name}, {app.institute.state_name.name}
                    </p>
                  </div>
                </div>
                <p>{app.institutePrograms.map((program) => program.institute_course_name)}</p>
              </div>
            ))}

            <div className={style.totalAmountDiv}>
              <p className={style.paymentAmount}>Payment Amount: <strong>₹{order.cart.final_amount}</strong></p>
              <span>Paid</span>
            </div>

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
                    <span>₹{order.cart.discount_amount}</span>
                  </div>
                  <div className={style.paymentSummary_wrap_item}>
                    <p><strong>Paid</strong></p>
                    <span><strong>₹{order.cart.final_amount} </strong></span>
                  </div>
                </div>
              </div>
            )}

            <button 
              className={style.viewMoreDetails}
              onClick={() => togglePaymentSummary(order.id.toString())}
            >
              {expandedOrders.has(order.id.toString()) ? 'Hide details' : 'View more details'}
              <Image
                src={applicationViewArrow}
                alt="arrow-right-long"
                width={22}
                height={22}
                className={expandedOrders.has(order.id.toString()) ? style.rotatedArrow : ''}
              />
            </button>

          </div>
        ))
      )}
    </div>
  
    </>
    
  );
};

export default OrderList;
