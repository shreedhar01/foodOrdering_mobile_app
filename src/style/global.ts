import { StyleSheet } from "react-native"

export const colors = {
    brandColor : "#ff5900",
    primaryTextColor: "#1A0400",
    secondaryTextColor: "#FFFFFF"
}

export const globalStyle = StyleSheet.create({
    containerNormal:{
        flex: 1,
        alignItems:"center",
        justifyContent:"center",
        backgroundColor: "white",
        position: "relative",
        // padding: 32,
        gap: 28
    },
    textTitle:{
        fontSize:24,
        color: colors.primaryTextColor,
        fontWeight: "bold"
    },
    textNormal:{
        fontSize:16,
        color: colors.primaryTextColor,
    },
})