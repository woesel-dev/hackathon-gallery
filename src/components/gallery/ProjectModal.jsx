import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  X, 
  ExternalLink, 
  Github, 
  Calendar, 
  User,
  Trash2
} from "lucide-react";
import { format } from "date-fns";

export default function ProjectModal({ 
  project, 
  onClose, 
  showActions = false, 
  onDelete 
}) {
  if (!project) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={handleBackdropClick}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <h2 className="text-2xl font-bold text-gray-900 pr-8">
              {project.title}
            </h2>
            <div className="flex items-center gap-2">
              {showActions && onDelete && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    onDelete();
                    onClose();
                  }}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </Button>
              )}
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="rounded-full"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Content */}
          <div className="overflow-y-auto max-h-[calc(90vh-120px)]">
            <div className="p-6">
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Project Image */}
                <div>
                  {project.image_url ? (
                    <img
                      src={project.image_url}
                      alt={project.title}
                      className="w-full h-64 lg:h-80 object-cover rounded-xl shadow-lg"
                    />
                  ) : (
                    <div className="w-full h-64 lg:h-80 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center">
                      <span className="text-6xl font-bold text-gray-400">
                        {project.title.charAt(0)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Project Details */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
                    <p className="text-gray-600 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Tech Stack</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.tech_stack?.map(tech => (
                        <Badge 
                          key={tech} 
                          variant="secondary"
                          className="px-3 py-1 bg-blue-50 text-blue-700 border-blue-200"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Project Links */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Links</h3>
                    <div className="space-y-3">
                      {project.github_url && (
                        <a
                          href={project.github_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:border-gray-300 hover:bg-gray-50 transition-colors"
                        >
                          <Github className="w-5 h-5 text-gray-600" />
                          <div>
                            <p className="font-medium text-gray-900">GitHub Repository</p>
                            <p className="text-sm text-gray-500">View source code</p>
                          </div>
                          <ExternalLink className="w-4 h-4 text-gray-400 ml-auto" />
                        </a>
                      )}
                      {project.demo_url && (
                        <a
                          href={project.demo_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:border-gray-300 hover:bg-gray-50 transition-colors"
                        >
                          <ExternalLink className="w-5 h-5 text-gray-600" />
                          <div>
                            <p className="font-medium text-gray-900">Live Demo</p>
                            <p className="text-sm text-gray-500">Try it out</p>
                          </div>
                          <ExternalLink className="w-4 h-4 text-gray-400 ml-auto" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Project Meta */}
                  <div className="pt-4 border-t space-y-3">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <User className="w-4 h-4" />
                      <span>Created by {project.created_by?.split('@')[0] || 'Unknown'}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="w-4 h-4" />
                      <span>
                        Uploaded on {format(new Date(project.created_date), "MMMM d, yyyy")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
