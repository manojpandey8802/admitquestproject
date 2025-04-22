import { useEffect, useState } from "react";
import Image from "next/image";
import { useSession } from "next-auth/react";
import style from "../component/profile.module.scss";
import { orderDataFetched } from "../../../../api/services/auth";

type Institute = {
  display_name: string;
  city_name: { name: string };
  state_name: { name: string };
  logo : string;


};

type Course = {
  name: string;
};

type Application = {
    id: string;
    institute_program: {
      institute_course_name: string;
    };
    institute: {
      name: string;
      city_name: { name: string };
      state_name: { name: string };
      logo : string;
    };
    course: {
      name: string;
    };
  };

type Cart = {
  applications: Application[];
};

type Order = {
  id: number;
  order_no: string | null;
  cart: Cart;
};

const OrderList = () => {
  const { data: session } = useSession();
  const token = session?.accessToken;

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!token) return;

      try {
        const { success, data, message } = await orderDataFetched(token);

        if (!success) {
          setError(message || "Failed to fetch orders.");
          return;
        }

        console.log('datssdddsa', data);

        if (Array.isArray(data)) {
          setOrders(data);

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
  }, [token]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className={style.applicationprocesswrapper_mid_all}>
      {orders.length === 0 ? (
        <div className={style.noapplicationprocesswrapper_key}>
        <p>No applications received  yet.</p>
        </div>
      ) : (
        orders.map((order) => (
          <div key={order.id} className={style.applicationprocesswrapper_key}>
            <h4>Application ID:: {order.order_no || "N/A"}</h4>

            {order.cart?.applications?.map((app) => (
              <div
                key={app.id}
                className={style.applicationprocesswrapper_mid_card_wrap}
              >
                <div className={style.applicationprocesswrapper_mid_card}>
                  <div className={style.applicationprocesswrapper_mid_card_logo}>
                    <Image
                    src={app.institute?.logo || "/images/collegeDefaultLogo.svg"}
                    alt="Institute Logo"
                    width={50}
                    height={50}
                    priority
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
                <p>{app.institute_program.institute_course_name}</p>
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
};

export default OrderList;
