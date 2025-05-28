import "../../styles/base/_reset_second.scss";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";

export default function LightLayout({
  children,
}: {
  children: React.ReactNode;
}) {
    return (
        <>
        <Header />
        <main>{children}</main>
        <Footer />
        </>
    );
}
