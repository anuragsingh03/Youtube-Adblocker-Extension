chrome.declarativeNetRequest.updateDynamicRules({
  addRules: [
    {
      id: 1,
      priority: 1,
      action: { type: "block" },
      condition: {
        urlFilter: "doubleclick.net",
        resourceTypes: ["script", "xmlhttprequest", "image", "sub_frame"]
      }
    },
    {
      id: 2,
      priority: 1,
      action: { type: "block" },
      condition: {
        urlFilter: "googleadservices.com",
        resourceTypes: ["script", "xmlhttprequest", "image"]
      }
    },
    {
      id: 3,
      priority: 1,
      action: { type: "block" },
      condition: {
        urlFilter: "||googlevideo.com/videoplayback*ctier=L*",
        resourceTypes: ["media"]
      }
    }
  ],
  removeRuleIds: [1, 2, 3]
});