import React, { useState, useEffect } from "react";
import { Project } from "@/entities/project";  // fixed lowercase
import { User } from "@/entities/user";        // fixed lowercase
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  User as UserIcon,
  Calendar,
  Code2,
  Plus,
  Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { Alert, AlertDescription } from "@/components/ui/alert";

import ProjectCard from "@/components/gallery/ProjectCard";
import ProjectModal from "@/components/gallery/ProjectModal";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchUserAndProjects();
  }, []);

  const fetchUserAndProjects = async () => {
    try {
      const userData = await User.me();
      setUser(userData);

      const userProjects = await Project.filter(
        { created_by: userData.email },
        "-created_date"
      );
      setProjects(userProjects);
    } catch (error) {
      if (error.message?.includes("not authenticated")) {
        await User.login();
      } else {
        setError("Failed to load your profile. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const deleteProject = async (projectId) => {
    if (!window.confirm("Are you sure you want to delete this project?")) {
      return;
    }
    try {
      await Project.delete(projectId);
      setProjects((prev) => prev.filter((p) => p.id !== projectId));
      setSelectedProject(null);
    } catch (error) {
      setError("Failed to delete project. Please try again.");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Please Login</h2>
            <p className="text-gray-600 mb-6">
              You need to login to view your profile
            </p>
            <Button onClick={() => User.login()}>Login</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <Card className="overflow-hidden">
            <div className="h-32 bg-gradient-to-r from-blue-500 to-purple-600"></div>
            <CardContent className="relative pt-0 pb-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-end gap-6 -mt-16">
                <div className="w-24 h-24 bg-white rounded-full border-4 border-white flex items-center justify-center shadow-lg">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-2xl">
                      {user.full_name?.charAt(0) || "U"}
                    </span>
                  </div>
                </div>
                <div className="flex-1 sm:mt-8">
                  <h1 className="text-3xl font-bold text-gray-900">
                    {user.full_name}
                  </h1>
                  <p className="text-gray-600 mt-1">{user.email}</p>
                  <div className="flex items-center gap-4 mt-4">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="w-4 h-4" />
                      Joined{" "}
                      {format(new Date(user.created_date), "MMMM yyyy")}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Code2 className="w-4 h-4" />
                      {projects.length} project
                      {projects.length !== 1 ? "s" : ""}
                    </div>
                  </div>
                </div>
                <Link to={createPageUrl("Upload")}>
                  <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
                    <Plus className="w-4 h-4" />
                    New Project
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Projects Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">My Projects</h2>
            {projects.length > 0 && (
              <Badge variant="secondary" className="text-lg px-4 py-2">
                {projects.length} project
                {projects.length !== 1 ? "s" : ""}
              </Badge>
            )}
          </div>

          {projects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  showOwnership={false}
                  onClick={() => setSelectedProject(project)}
                  onDelete={() => deleteProject(project.id)}
                />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="w-32 h-32 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-6">
                <Code2 className="w-16 h-16 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                No Projects Yet
              </h3>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                Start showcasing your amazing work! Upload your first project
                and let the SMIT community see what you've built.
              </p>
              <Link to={createPageUrl("Upload")}>
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 gap-2">
                  <Plus className="w-5 h-5" />
                  Upload Your First Project
                </Button>
              </Link>
            </motion.div>
          )}
        </div>

        {/* Project Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          showActions={true}
          onDelete={() => deleteProject(selectedProject?.id)}
        />
      </div>
    </div>
  );
}
