import React, {
  useContext,
  useState,
} from "react";

import { useForm } from "react-hook-form";

import axios from "axios";

import { toast } from "react-toastify";

import { Context } from "../main";

import {
  Link,
  useNavigate,
} from "react-router-dom";

const Login = () => {

  const {
    setIsAuthenticated,
    setUser,
  } = useContext(Context);

  const navigateTo =
    useNavigate();

  const [walletAddress, setWalletAddress] =
    useState("");

  const {
    register,
    handleSubmit,
  } = useForm();

  /* =========================================
     CONNECT WALLET
  ========================================= */
  const connectWallet =
    async () => {

      try {

        if (
          !window.ethereum
        ) {

          toast.error(
            "MetaMask not installed"
          );

          return;
        }

        const accounts =
          await window.ethereum.request(
            {
              method:
                "eth_requestAccounts",
            }
          );

        if (
          accounts.length > 0
        ) {

          setWalletAddress(
            accounts[0]
          );

          toast.success(
            "Wallet connected"
          );
        }

      } catch (error) {

        console.error(error);

        toast.error(
          "Wallet connection failed"
        );
      }
    };

  /* =========================================
     LOGIN
  ========================================= */
  const handleLogin =
    async (data) => {

      try {

        const res =
          await axios.post(
            "http://localhost:4000/api/v1/user/login",
            data,
            {
              withCredentials: true,

              headers: {
                "Content-Type":
                  "application/json",
              },
            }
          );

        toast.success(
          res.data.message
        );

        setIsAuthenticated(
          true
        );

        /* =====================================
           SAVE WALLET IF CONNECTED
        ===================================== */

        if (
          walletAddress
        ) {

          try {

            await axios.put(
              "http://localhost:4000/api/v1/user/wallet",
              {
                walletAddress,
              },
              {
                withCredentials: true,
              }
            );

          } catch (walletErr) {

            console.log(
              "Wallet save failed",
              walletErr
            );
          }
        }

        // Fetch updated user
        const userRes =
          await axios.get(
            "http://localhost:4000/api/v1/user/me",
            {
              withCredentials: true,
            }
          );

        setUser(
          userRes.data.user
        );

        navigateTo(
          "/tenant"
        );

      } catch (error) {

        console.error(
          error
        );

        toast.error(
          error.response?.data
            ?.message ||
            "Login failed"
        );
      }
    };

  return (
    <>

      <form
        className="auth-form"
        onSubmit={handleSubmit(
          (data) =>
            handleLogin(data)
        )}
      >

        <h2>
          Login
        </h2>

        {/* EMAIL */}
        <input
          type="email"
          placeholder="Email"
          required
          {...register(
            "email"
          )}
        />

        {/* PASSWORD */}
        <input
          type="password"
          placeholder="Password"
          required
          {...register(
            "password"
          )}
        />

        {/* WALLET CONNECT */}
        <button
          type="button"
          onClick={
            connectWallet
          }
          className="bg-black text-white py-2 rounded-lg mt-3"
        >
          {walletAddress
            ? `Wallet Connected: ${walletAddress.slice(
                0,
                6
              )}...${walletAddress.slice(
                -4
              )}`
            : "Connect MetaMask"}
        </button>

        {/* FORGOT PASSWORD */}
        <p className="forgot-password">

          <Link
            to={
              "/password/forgot"
            }
          >
            Forgot your password?
          </Link>

        </p>

        {/* LOGIN */}
        <button type="submit">
          Login
        </button>

      </form>

    </>
  );
};

export default Login;