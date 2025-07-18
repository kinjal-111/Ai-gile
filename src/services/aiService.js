import { getDummyResponse } from "./dummyDataService";
import { getOpenAIResponse } from "./openaiService";
import { loader } from "../components/Loader";

// Global toggle state - can be controlled from App component
let useDummyData = true;

export const setUseDummyData = (value) => {
    useDummyData = value;
};

export const getUseDummyData = () => {
    return useDummyData;
};

export const getAIResponse = async (userInput, prompt) => {
    if (useDummyData) {
        loader.show();
        try {
            await new Promise(resolve => setTimeout(resolve, 2000));
        } finally {
            loader.hide();
        }
        return getDummyResponse(prompt);
    } else {
        return getOpenAIResponse(userInput, prompt);
    }
};