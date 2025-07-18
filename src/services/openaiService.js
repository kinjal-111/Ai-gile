// src/services/openaiService.js
import axios from "axios";
import RFD_PROMPT from "../prompts/rfp_analyzer";
import DATA_PROMPT from "../prompts/data_analyzer";
import EPICS_PROMPT from "../prompts/epics";
import SCREEN_MOCKUP_PROMPT from "../prompts/screen_mockup";
import TECHNICAL_DESIGN_PROMPT from "../prompts/technical_design";

export const getOpenAIResponse = async (userInput, prompt) => {
  // Use Create React App's process.env for env variables
  const openAIApiKey = process.env.REACT_APP_OPENAI_API_KEY;

  if (!openAIApiKey) {
    throw new Error(
      "OpenAI API key is not defined. Ensure REACT_APP_OPENAI_API_KEY is set in your .env file at the project root, prefixed with REACT_APP_, and restart the dev server."
    );
  }

  const openAIEndpoint = process.env.REACT_APP_OPENAI_ENDPOINT;
  const openAIApiVersion = process.env.REACT_APP_OPENAI_API_VERSION;
  const openAIDeployment = process.env.REACT_APP_OPENAI_DEPLOYMENT;

  const apiUrl = `${openAIEndpoint}/openai/deployments/${openAIDeployment}/chat/completions?api-version=${openAIApiVersion}`;

  let systemPrompt = "";

  switch (prompt) {
    case "rfp_analyzer":
      systemPrompt = RFD_PROMPT;
      break;
    case "data_analyzer":
      systemPrompt = DATA_PROMPT;
      break;
    case "epics":
      systemPrompt = EPICS_PROMPT;
      break;
    case "screen_mockup":
      systemPrompt = SCREEN_MOCKUP_PROMPT;
      break;
    case "technical_design":
      systemPrompt = TECHNICAL_DESIGN_PROMPT;
      break;
    default:
      systemPrompt = "";
  }
  console.log(systemPrompt);

  const payload = {
    model: "gpt-4",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userInput },
    ],
    temperature: 0.7,
  };

  try {
    const response = await axios.post(apiUrl, payload, {
      headers: {
        "Content-Type": "application/json",
        "api-key": openAIApiKey,
      },
    });

    console.log(response.data.choices[0]);

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error("Error in getOpenAIResponse:", error);
    if (error.response) {
      const errorDetails = error.response.data;
      throw new Error(
        `OpenAI API error: ${error.response.status} ${error.response.statusText} - ${errorDetails.error.message}`
      );
    } else {
      throw error;
    }
  }
};
