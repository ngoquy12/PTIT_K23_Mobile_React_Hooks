import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";

export default function Timer() {
  const [time, setTime] = useState<number>(0);

  // Nếu như muốn đăng ký các side effect, thì phải đưa vào trong useEffect để xử lý,
  // Trước khi unmount component thì cần phải dọn dẹp

  useEffect(() => {
    const intervalId = setInterval(() => {
      console.log("Time: ", time);

      setTime((prev) => prev + 1);
    }, 1000); // Memory leak

    // Clean up function: chạy trước khi component bị unmount
    return () => clearInterval(intervalId);
  }, [time]);

  return (
    <View>
      <Text>Timer: {time}</Text>
    </View>
  );
}
