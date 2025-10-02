import Timer from "@/components/Timer";
import { useNetInfo } from "@react-native-community/netinfo";
import React, { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface Student {
  studentName?: string;
  email?: string;
  password?: string;
  address?: string;
}

export default function HomeScreen() {
  const [count, setCount] = useState<number>(0);
  const [isShow, setIsShow] = useState<boolean>(false);

  // Lấy ra thông tin của hook useNetInfo
  const netInfo = useNetInfo();

  const [student, setStudent] = useState<Student>({
    studentName: "",
    email: "",
    password: "",
    address: "",
  });

  const handleIncrease = () => {
    setCount(count + 1);
  };
  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Text>React hook</Text>
        <Text>Count: {count}</Text>
        <Button title="Increase" onPress={handleIncrease} />
        <TextInput
          onChangeText={(value) =>
            setStudent({ ...student, studentName: value })
          }
          style={styles.textInput}
          placeholder="Enter username"
        />
        <TextInput
          onChangeText={(value) => setStudent({ ...student, email: value })}
          style={styles.textInput}
          placeholder="Enter email"
        />
        <TextInput
          onChangeText={(value) => setStudent({ ...student, password: value })}
          style={styles.textInput}
          placeholder="Enter password"
        />
        <TextInput
          onChangeText={(value) => setStudent({ ...student, address: value })}
          style={styles.textInput}
          placeholder="Enter address"
        />

        <Button
          onPress={() => setIsShow(!isShow)}
          title={isShow ? "Hidden" : "Show"}
        />

        {isShow && <Timer />}

        <Text>-------------------------</Text>
        <Text>
          Trạng thái kết nối mạng: {netInfo.isConnected ? "Online" : "Offline"}
        </Text>
        <Text>Loại mạng đang kết nối: {netInfo.type}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // justifyContent: "center",
    alignItems: "center",
  },
  textInput: {
    borderWidth: 1,
    height: 56,
    padding: 16,
    width: 200,
    color: "#333",
  },
});
