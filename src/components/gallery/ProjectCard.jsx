import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  ExternalLink, 
  Github, 
  Calendar, 
  User,
  MoreHorizontal,
  Trash2
} from "lucide-react";
import { format } from "date-fns";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function ProjectCard({ 
  project, 
  index, 
  onClick, 
  showOwnership = true, 
  onDelete 
}) {
  const handleCardClick = (e) => {
    // Don't trigger modal if clicking on links or buttons
    if (e.target.closest('a') || e.target.closest('button')) {
      return;
    }
    onClick && onClick();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="group"
    >
      <Card 
        className="overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl border-0 shadow-md bg-white/80 backdrop-blur-sm"
        onClick={handleCardClick}
      >
        {/* Project Image */}
        <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
          {project.image_url ? (
            <img
              src={project.image_url}
              alt={project.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100">
              <span className="text-4xl font-bold text-gray-400">
                {project.title.charAt(0)}
              </span>
            </div>
          )}
          
          {/* Action Menu for owned projects */}
          {onDelete && (
            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="secondary"
                    size="icon"
                    className="w-8 h-8 bg-white/90 hover:bg-white"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete();
                    }}
                    className="text-red-600 focus:text-red-600"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete Project
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )}

          {/* Quick Links Overlay */}
          <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                <Button
                  variant="secondary"
                  size="icon"
                  className="w-8 h-8 bg-white/90 hover:bg-white"
                >
                  <Github className="w-4 h-4" />
                </Button>
              </a>
            )}
            {project.demo_url && (
              <a
                href={project.demo_url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                <Button
                  variant="secondary"
                  size="icon"
                  className="w-8 h-8 bg-white/90 hover:bg-white"
                >
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </a>
            )}
          </div>
        </div>

        <CardContent className="p-6">
          <div className="space-y-3">
            <div>
              <h3 className="font-bold text-xl text-gray-900 mb-2 line-clamp-1">
                {project.title}
              </h3>
              <p className="text-gray-600 text-sm line-clamp-2">
                {project.description}
              </p>
            </div>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-1">
              {project.tech_stack?.slice(0, 3).map(tech => (
                <Badge 
                  key={tech} 
                  variant="secondary" 
                  className="text-xs px-2 py-1 bg-blue-50 text-blue-700 border-blue-200"
                >
                  {tech}
                </Badge>
              ))}
              {project.tech_stack?.length > 3 && (
                <Badge variant="secondary" className="text-xs px-2 py-1">
                  +{project.tech_stack.length - 3} more
                </Badge>
              )}
            </div>

            {/* Project Meta */}
            <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t">
              {showOwnership && (
                <div className="flex items-center gap-1">
                  <User className="w-3 h-3" />
                  <span className="truncate max-w-[120px]">
                    {project.created_by?.split('@')[0] || 'Unknown'}
                  </span>
                </div>
              )}
              <div className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                <span>{format(new Date(project.created_date), "MMM d, yyyy")}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}