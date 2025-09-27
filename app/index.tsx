import { Badge, BadgeText } from "@/components/ui/badge";
import Text from "@/components/ui/text";
import View from "@/components/ui/view";
import { ImageBackground } from "react-native";

export default function Index() {
  return (
    <ImageBackground src="https://picsum.photos/200/300" style={{ flex: 1 }}>
      <View className="flex flex-1">
        <View
          flex
          justify="center"
          items="center"
          className="bg-destructive/10"
        >
          <Text>Variables cant apply opacity</Text>
          <Badge variant="secondary">
            <BadgeText>Badge</BadgeText>
          </Badge>
        </View>
        <View flex justify="center" items="center" className="bg-blue-500/20">
          <Text>Bg with opacity</Text>
        </View>
      </View>
    </ImageBackground>
  );
}
