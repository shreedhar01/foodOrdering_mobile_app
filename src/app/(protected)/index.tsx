import { useEffect, useState } from "react";
import { router } from "expo-router";

export default function index() {
  useEffect(()=>{
    router.replace("/(protected)/Location")
  },[])

  return (
    <>
    </>
  );
}
