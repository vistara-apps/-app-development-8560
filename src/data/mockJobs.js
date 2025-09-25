export const mockJobs = [
  {
    jobId: 1,
    title: "Quick Location Visit",
    description: "Secret data arrival event with a family. Visit to confirm arrival status, investigate further than expected.",
    reward: "$15",
    estimatedDuration: "15 mins",
    location: { lat: 37.7749, lng: -122.4194, address: "San Francisco, CA" },
    status: "open",
    posterId: "user123",
    createdAt: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
    expiresAt: new Date(Date.now() + 55 * 60 * 1000), // 55 minutes from now
    category: "investigation",
    urgency: "high",
    distance: "0.2 mi"
  },
  {
    jobId: 2,
    title: "Emergency Event Documentation",
    description: "Massive food contamination outbreak at Discovery. Document the scene and interview witnesses immediately for investigation.",
    reward: "$25",
    estimatedDuration: "30 mins",
    location: { lat: 37.7849, lng: -122.4094, address: "Discovery District, SF" },
    status: "open",
    posterId: "user456",
    createdAt: new Date(Date.now() - 10 * 60 * 1000), // 10 minutes ago
    expiresAt: new Date(Date.now() + 50 * 60 * 1000), // 50 minutes from now
    category: "documentation",
    urgency: "urgent",
    distance: "0.5 mi"
  },
  {
    jobId: 3,
    title: "Quick Location Skip",
    description: "Reach fight commission area, massaging award. Collect evidence and do initial research work at the National arena.",
    reward: "$12",
    estimatedDuration: "20 mins",
    location: { lat: 37.7649, lng: -122.4294, address: "Mission District, SF" },
    status: "open",
    posterId: "user789",
    createdAt: new Date(Date.now() - 2 * 60 * 1000), // 2 minutes ago
    expiresAt: new Date(Date.now() + 58 * 60 * 1000), // 58 minutes from now
    category: "collection",
    urgency: "normal",
    distance: "0.8 mi"
  }
];