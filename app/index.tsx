import { Button, Image, ScrollView, Text, TextInput, View } from "react-native";

export default function Home() {
  return (
   <ScrollView>
      <View style={{ justifyContent: "center", backgroundColor: "#c74141" }}>
        <View style={{
          backgroundColor: "white", margin: 20, padding: 20,
          borderRadius: 10, flexDirection: "row",
          justifyContent: "space-between", alignItems: "center",
        }}>
          <Text style={{ borderRadius: 10, borderColor: "black", borderWidth: 1, padding: 10, fontSize: 18 }}>
            Sandaru
          </Text>
          <Text style={{ borderRadius: 10, borderColor: "black", borderWidth: 1, padding: 10, fontSize: 18 }}>
            test
          </Text>
          <Text style={{ borderRadius: 10, borderColor: "black", borderWidth: 1, padding: 10, fontSize: 18 }}>
            Online
          </Text>
        </View>
      </View>

      {/* ---- Login Page ---- */}
      <View style={{ justifyContent: "center", alignItems: "center" }}>
        <View style={{
          width: "80%", margin: 50, padding: 20,
          backgroundColor: "#ddc5c5", borderColor: "black",
          borderWidth: 1, borderRadius: 10, alignItems: "center",
        }}>
          <View style={{ margin: 10, padding: 10, backgroundColor: "#c74141", borderRadius: 10, width: "100%", alignItems: "center" }}>
            <Text style={{ fontSize: 24, fontWeight: "bold" }}> login page</Text>
          </View>
          <View style={{ marginTop: 10, padding: 10, borderRadius: 10, height: 50, width: "100%" }}>
            <TextInput style={{ fontSize: 20 }} placeholder="Username" />
          </View>
          <View style={{ margin: 10, padding: 20, borderRadius: 10, width: "100%" }}>
            <TextInput style={{ fontSize: 20 }} placeholder="email" />
          </View>
          <View style={{ margin: 10, padding: 10, borderRadius: 10, width: "100%" }}>
            <TextInput style={{ fontSize: 20 }} placeholder="Password" secureTextEntry />
          </View>
          <View>
            <Button title="Login" onPress={() => alert("Login pressed")} />
          </View>
        </View>
      </View>

      {/* ---- Boxes ---- */}
      <View style={{ flexDirection: "row", justifyContent: "space-around", alignItems: "center" }}>
        <View style={{ backgroundColor: "#c74141", padding: 20, borderRadius: 10, height: 100, width: "30%", alignItems: "center" }}>
          <Text>box1</Text>
        </View>

        <View style={{ backgroundColor: "#c74141", padding: 20, borderRadius: 10, height: 100, width: "30%", alignItems: "center" }}>
          <Text>box2</Text>
        </View>

        <View style={{ backgroundColor: "#554b4b", padding: 20, borderRadius: 10, height: "100%", width: "30%", alignItems: "center" }}>  {/* ✅ Fixed height */}
          <Image source={{ uri: "https://images.pexels.com/photos/4800458/pexels-photo-4800458.jpeg" }} style={{ width: "10%", height: "10%" }} />
          <Text>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nostrum minus quae molestiae! Repudiandae necessitatibus aliquam reiciendis dolorem ipsum? Fugiat eos neque ipsum voluptates quaerat, quia alias repudiandae dolore beatae debitis..</Text>
        </View>

      </View>
    </ScrollView>
  );
}