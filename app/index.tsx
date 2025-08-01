import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { Stack } from "expo-router";
import moment from "moment";
import { useState } from "react";
import {
  Alert,
  Button,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function HomeScreen() {
  const [name, setName] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState(new Date());
  const [showDateOfBirthPicker, setShowDateOfBirthPicker] = useState(false);
  const [toDate, setToDate] = useState(new Date());
  const [showToDatePicker, setShowToDatePicker] = useState(false);

  const updateDateOfBirth = (
    event: DateTimePickerEvent,
    selectedDate?: Date
  ) => {
    const currentDate = selectedDate || dateOfBirth;
    setShowDateOfBirthPicker(Platform.OS === "ios"); // iOS keeps the picker open
    setDateOfBirth(currentDate);
  };

  const updateToDate = (event: DateTimePickerEvent, selectedDate?: Date) => {
    const currentDate = selectedDate || dateOfBirth;
    setShowToDatePicker(Platform.OS === "ios"); // iOS keeps the picker open
    setToDate(currentDate);
  };

  const calculate = () => {
    const start = moment(dateOfBirth);
    const end = moment(toDate);

    if (start.isAfter(end)) {
      Alert.alert(
        "Error",
        "Date of birth needs to be earlier than the age at date."
      );
      return;
    }

    const duration = moment.duration(end.diff(start));

    const years = duration.years();
    const months = duration.months();
    const days = duration.days();

    const message = `You're ${years} years, ${months} months, and ${days} days old. Thank you!`;

    Alert.alert(`Hello ${name}`, message);
  };

  return (
    <>
      <Stack.Screen options={{ title: "Age Calculator" }} />
      <View style={styles.container}>
        <Text>What&rsquo;s your name?</Text>
        <TextInput
          style={{ height: 40, padding: 5 }}
          placeholder="e.g. Abdul Majid"
          onChangeText={(newName) => setName(newName)}
          defaultValue={name}
        />

        <Text style={{ marginTop: 15 }}>Date of birth</Text>
        <Button
          onPress={() => setShowDateOfBirthPicker(true)}
          title={moment(dateOfBirth).format("DD-MM-YYYY")}
        />
        {showDateOfBirthPicker && (
          <DateTimePicker
            value={dateOfBirth}
            mode="date"
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={updateDateOfBirth}
          />
        )}

        <Text style={{ marginTop: 15 }}>Age at the Date of</Text>
        <Button
          onPress={() => setShowToDatePicker(true)}
          title={moment(toDate).format("DD-MM-YYYY")}
        />
        {showToDatePicker && (
          <DateTimePicker
            value={toDate}
            mode="date"
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={updateToDate}
          />
        )}

        <Text style={{ marginTop: 15 }}>
          <Button onPress={calculate} title="Calculate" color="#104ae9ff" />
        </Text>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 30,
    alignItems: "center",
  },
});
