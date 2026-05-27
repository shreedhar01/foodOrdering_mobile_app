import { StyleSheet } from "react-native"

export const colors = {
    brandColor : "#E97451",
    primaryTextColor: "#1A0400",
    secondaryTextColor: "#FFFFFF"
}

export const globalStyle = StyleSheet.create({
    containerNormal:{
        flex: 1,
        alignItems:"center",
        justifyContent:"center"
    },
    textTitle:{
        fontSize:24,
        color: colors.primaryTextColor,
        fontWeight: "bold"
    },
    textNormal:{
        fontSize:16,
        color: colors.primaryTextColor
    },
})