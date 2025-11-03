import Layout from "../components/Layout/Layout";

import { motion } from "framer-motion";
import { useAuth } from "../context/auth";

const HomePage = () => {
  const [auth] = useAuth();
  return (
    <Layout>
      <div className="w-full d-flex justify-center items-center grad h-screen overflow-hidden p-5">
        <div className="row">
          <div className="d-flex p-5 justify-center items-center col-md-6 col-lg-6 col-xxl-6 col-xl-6 col-sm-12 col-12">
            <div className="d-block sm:mt-10">
              <motion.div
                initial={{ x: "-50%" }}
                animate={{ x: 0 }}
                style={{ fontWeight: "500" }}
                transition={{ duration: 10, type: "spring", stiffness: 30 }}
                className="text-3xl mt-9 text-green-900 ret"
              >
                ELECTION CAMPAIGN
              </motion.div>
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1, ease: "easeInOut" }}
              >
                <p className="pop text-md text-green-900">
                  Transform your curiosity into coding skills with <br /> a
                  decade of teaching experience. Let&apos;s explore the world of{" "}
                  <br />
                  programming and ignite a passion for technology together.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }}
                className="pop"
              >
                <a href={`${auth && auth.user ? "/vote" : "/signup"}`}>
                  <button className="bg-green-900 mt-3 w-40 py-2  text-white">
                    {auth && auth.user ? "Vote Now" : "Sign Up To Vote"}
                  </button>
                </a>
              </motion.div>
            </div>
          </div>
          <div className="d-flex justify-center p-5 items-center col-md-6 col-lg-6 col-xxl-6 col-xl-6 col-sm-12 col-12 ">
            <motion.img
              src="/govt.png"
              alt=""
              className="w-auto hidden sm:block" // Hides on small screens
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1, ease: "easeInOut" }}
              style={{ borderRadius: "100px" }}
            />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default HomePage;
