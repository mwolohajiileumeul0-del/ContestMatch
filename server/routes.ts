import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTeamRecruitmentSchema, insertTeamApplicationSchema } from "@shared/schema";
import bcrypt from "bcrypt";

export async function registerRoutes(app: Express): Promise<Server> {
  // Initialize admin user if doesn't exist
  const adminUser = await storage.getUserByUsername("swhjoseph");
  if (!adminUser) {
    const hashedPassword = await bcrypt.hash("12345", 10);
    await storage.createUser({
      username: "swhjoseph",
      password: hashedPassword,
    });
    console.log("Admin user created: swhjoseph");
  }

  // Admin login
  app.post("/api/admin/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      
      const user = await storage.getUserByUsername(username);
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const isValid = await bcrypt.compare(password, user.password);
      if (!isValid) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      res.json({ success: true, user: { id: user.id, username: user.username } });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ error: "Login failed" });
    }
  });

  // Create team recruitment
  app.post("/api/recruitments", async (req, res) => {
    try {
      const validatedData = insertTeamRecruitmentSchema.parse(req.body);
      const recruitment = await storage.createTeamRecruitment(validatedData);
      res.json(recruitment);
    } catch (error) {
      console.error("Create recruitment error:", error);
      res.status(400).json({ error: "Failed to create recruitment" });
    }
  });

  // Get all team recruitments
  app.get("/api/recruitments", async (req, res) => {
    try {
      const recruitments = await storage.getAllTeamRecruitments();
      res.json(recruitments);
    } catch (error) {
      console.error("Get recruitments error:", error);
      res.status(500).json({ error: "Failed to fetch recruitments" });
    }
  });

  // Create team application
  app.post("/api/applications", async (req, res) => {
    try {
      const validatedData = insertTeamApplicationSchema.parse(req.body);
      const application = await storage.createTeamApplication(validatedData);
      res.json(application);
    } catch (error) {
      console.error("Create application error:", error);
      res.status(400).json({ error: "Failed to create application" });
    }
  });

  // Get all team applications
  app.get("/api/applications", async (req, res) => {
    try {
      const applications = await storage.getAllTeamApplications();
      res.json(applications);
    } catch (error) {
      console.error("Get applications error:", error);
      res.status(500).json({ error: "Failed to fetch applications" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
