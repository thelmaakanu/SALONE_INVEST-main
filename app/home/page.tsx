"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  LayoutDashboard, 
  FolderKanban, 
  Settings, 
  Users, 
  Bell, 
  Search,
  Plus,
  ArrowUpRight,
  Clock,
  Zap,
  LogOut,
  ChevronDown,
  Landmark,
  MapPin,
  FileText,
  MessageSquare,
  Building2,
  CheckCircle2,
  FileWarning,
  Upload,
  Check,
  Download,
  Eye,
  X,
  CreditCard,
  ShieldCheck,
  Send
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const sidebarLinks = [
  { name: "Live Dashboard", icon: LayoutDashboard },
  { name: "My Applications", icon: FolderKanban },
  { name: "Tax Incentives", icon: Zap },
  { name: "Land Bank Registry", icon: MapPin },
  { name: "Corporate Registry", icon: Landmark },
  { name: "Official Documents", icon: FileText },
  { name: "NIB Support", icon: MessageSquare },
  { name: "Settings", icon: Settings },
];

const initialApplications = [
  { 
    id: "APP-2026-081",
    name: "Agri-Processing Plant Registration", 
    sector: "Agriculture",
    status: "Awaiting Action", 
    progress: 40,
    agency: "SLIEPA",
    date: "12 Apr 2026",
    action: "Upload Tax Clearance",
    urgent: true
  },
  { 
    id: "APP-2026-104",
    name: "Solar Farm Land Allocation", 
    sector: "Renewable Energy",
    status: "In Review", 
    progress: 75,
    agency: "Ministry of Lands",
    date: "05 Apr 2026",
    action: "View Status",
    urgent: false
  },
  { 
    id: "APP-2026-012",
    name: "Duty-Free Concession Request", 
    sector: "Logistics",
    status: "Approved", 
    progress: 100,
    agency: "National Revenue Authority",
    date: "28 Mar 2026",
    action: "Download Certificate",
    urgent: false
  },
];

const timelineEvents = [
  { 
    title: "Document Verified", 
    desc: "Your Environmental Impact Assessment was verified by the EPA.", 
    time: "2 hours ago",
    icon: CheckCircle2,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10"
  },
  { 
    title: "Action Required", 
    desc: "Corporate Registry requires additional BO identification.", 
    time: "Yesterday",
    icon: FileWarning,
    color: "text-amber-500",
    bg: "bg-amber-500/10"
  },
  { 
    title: "Application Received", 
    desc: "Agri-Processing Plant Registration was successfully logged.", 
    time: "12 Apr 2026",
    icon: FileText,
    color: "text-primary",
    bg: "bg-primary/10"
  },
];

function Modal({ isOpen, onClose, title, children }: any) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-[#11100F] border border-white/10 rounded-3xl w-full max-w-md p-6 shadow-[0_0_40px_rgba(0,0,0,0.5)] relative animate-in zoom-in-95 duration-200">
        <button onClick={onClose} className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors">
          <X className="w-5 h-5" />
        </button>
        <h2 className="text-xl font-display font-medium text-white mb-6 pr-6">{title}</h2>
        {children}
      </div>
    </div>
  );
}

export default function HomePage() {
  const [activeTab, setActiveTab] = useState("Live Dashboard");
  const [searchQuery, setSearchQuery] = useState("");
  const [applications, setApplications] = useState(initialApplications);
  const [activeModal, setActiveModal] = useState<"none" | "new_app" | "upload_tax" | "contact" | "generic_action">("none");
  const [modalState, setModalState] = useState<"idle" | "loading" | "success">("idle");
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);
  const [genericModalData, setGenericModalData] = useState({ title: "", text: "", actionText: "" });
  
  const [formData, setFormData] = useState({ newAppName: "", newAppSector: "Manufacturing", message: "" });
  const [loadingAppId, setLoadingAppId] = useState<string | null>(null);

  const handleActionClick = async (app: typeof initialApplications[0]) => {
    if (app.action === "Upload Tax Clearance") {
      setSelectedAppId(app.id);
      setActiveModal("upload_tax");
    } else if (app.action === "View Status") {
      setLoadingAppId(app.id);
      await new Promise(r => setTimeout(r, 1000));
      setLoadingAppId(null);
    } else if (app.action === "Download Certificate") {
      setLoadingAppId(app.id);
      await new Promise(r => setTimeout(r, 1500));
      setLoadingAppId(null);
    }
  };

  const handleGenericAction = (title: string, text: string, actionText: string) => {
    setGenericModalData({ title, text, actionText });
    setActiveModal("generic_action");
  };

  const handleModalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setModalState("loading");
    await new Promise(r => setTimeout(r, 1500));
    setModalState("success");
    await new Promise(r => setTimeout(r, 800));

    if (activeModal === "new_app") {
      setApplications([{
        id: `APP-2026-${Math.floor(Math.random() * 900) + 100}`,
        name: formData.newAppName || "New Investment Project",
        sector: formData.newAppSector,
        status: "Review Pending",
        progress: 10,
        agency: "NIB Fast-Track",
        date: "Just now",
        action: "View Status",
        urgent: false
      }, ...applications]);
      setActiveTab("My Applications");
    } else if (activeModal === "upload_tax" && selectedAppId) {
      setApplications(applications.map(app => 
        app.id === selectedAppId 
          ? { ...app, status: "In Review", progress: 60, action: "View Status", urgent: false } 
          : app
      ));
    }

    setActiveModal("none");
    setModalState("idle");
    setFormData({ newAppName: "", newAppSector: "Manufacturing", message: "" });
  };

  const closeModal = () => {
    if (modalState !== "loading") {
      setActiveModal("none");
      setModalState("idle");
    }
  };

  const renderApplicationsList = () => {
    return (
      <div className="flex flex-col gap-4">
        {applications.map((app) => {
          const isAppLoading = loadingAppId === app.id;
          return (
            <div 
              key={app.id}
              className={`p-6 rounded-3xl border transition-all duration-300 relative overflow-hidden ${
                app.urgent ? "bg-primary/5 border-primary/20" : "bg-[#11100F] border-white/5 hover:border-white/10"
              }`}
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-white/5">
                <div 
                  className={`h-full transition-all duration-1000 ${app.progress >= 100 ? "bg-emerald-500" : "bg-primary"}`}
                  style={{ width: `${app.progress}%` }}
                  {...(app.progress >= 100 && { style: { width: "100%", boxShadow: "0 0 10px #10b981" }})}
                />
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-mono text-muted-foreground px-2 py-1 rounded bg-white/5 border border-white/10">
                      {app.id}
                    </span>
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                      app.status === "Approved" ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20" :
                      app.status === "Awaiting Action" ? "bg-amber-500/10 text-amber-500 border border-amber-500/20" :
                      "bg-primary/10 text-primary border border-primary/20"
                    }`}>
                      {app.status}
                    </span>
                  </div>
                  <h3 className="text-lg font-medium text-white mb-2">{app.name}</h3>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5"><Building2 className="w-4 h-4 opacity-70" /> {app.agency}</span>
                    <span className="hidden sm:flex text-white/20">•</span>
                    <span className="hidden sm:flex items-center gap-1.5"><Clock className="w-4 h-4 opacity-70" /> Applied: {app.date}</span>
                  </div>
                </div>

                <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-4 border-t md:border-t-0 border-white/10 pt-4 md:pt-0">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-white">{app.progress}% Complete</span>
                    </div>
                    <Button 
                      onClick={() => handleActionClick(app)}
                      disabled={isAppLoading}
                      variant={app.urgent ? "default" : app.progress >= 100 ? "outline" : "secondary"}
                      className={`min-w-[170px] ${app.urgent ? "bg-primary text-white hover:bg-primary/90" : app.progress >= 100 ? "border-emerald-500/50 text-emerald-500 hover:bg-emerald-500/10" : "bg-white/5 text-white hover:bg-white/10"}`}
                    >
                      {isAppLoading ? (
                        <span className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                          Processing...
                        </span>
                      ) : (
                        <>
                          {app.action === "Download Certificate" && <Download className="w-4 h-4 mr-2" />}
                          {app.action === "Upload Tax Clearance" && <Upload className="w-4 h-4 mr-2" />}
                          {app.action === "View Status" && <Eye className="w-4 h-4 mr-2" />}
                          {app.action}
                        </>
                      )}
                    </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case "Live Dashboard":
        return (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
              {[
                { label: "Active Applications", value: applications.length.toString(), sub: "1 action required", icon: FolderKanban, trend: "Syncing" },
                { label: "Agencies Cleared", value: "4", sub: "across 2 projects", icon: Users, trend: "100% compliant" },
                { label: "Tax Incentives", value: "Active", sub: "Corporate Tax Holiday", icon: Zap, trend: "Expires 2031" },
                { label: "Est. Setup Time", value: "14", sub: "Days remaining", icon: Clock, trend: "-2 days faster" },
              ].map((stat, i) => (
                <div key={i} className="group p-6 rounded-3xl border border-white/5 bg-[#11100F] hover:bg-[#1A1918] hover:border-white/10 transition-all duration-300 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-white/5 to-transparent rounded-bl-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="flex justify-between items-start mb-6 relative">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <stat.icon className="w-6 h-6 text-primary" />
                    </div>
                    <span className="text-xs font-mono text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-md">{stat.trend}</span>
                  </div>
                  <div className="relative">
                    <p className="text-4xl font-display tracking-tight text-white mb-1">{stat.value}</p>
                    <p className="text-sm font-medium text-white/80">{stat.label}</p>
                    <p className="text-xs text-muted-foreground mt-1">{stat.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid xl:grid-cols-3 gap-8">
              <div className="xl:col-span-2 flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-display font-medium text-white">Application Pipeline</h2>
                  <Button onClick={() => setActiveTab("My Applications")} variant="ghost" className="text-primary hover:text-primary hover:bg-primary/10">View full registry →</Button>
                </div>
                {renderApplicationsList()}
              </div>

              <div className="flex flex-col gap-6">
                <h2 className="text-xl font-display font-medium text-white">NIB Communication</h2>
                <div className="p-6 rounded-3xl bg-[#11100F] border border-white/5 flex flex-col h-full">
                  <div className="flex-1 relative mb-6">
                    <div className="absolute left-[19px] top-4 bottom-4 w-px bg-white/10" />
                    <div className="space-y-6">
                      {timelineEvents.map((event, i) => (
                        <div key={i} className="relative flex gap-4">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border border-white/5 z-10 ${event.bg} ${event.color}`}>
                            <event.icon className="w-5 h-5" />
                          </div>
                          <div className="pt-2">
                            <h4 className="text-sm font-medium text-white">{event.title}</h4>
                            <p className="text-sm text-muted-foreground leading-relaxed mb-1">{event.desc}</p>
                            <span className="text-xs font-mono text-muted-foreground/60">{event.time}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-auto pt-6 border-t border-white/10">
                    <Button onClick={() => setActiveModal("contact")} variant="outline" className="w-full justify-center bg-transparent border-white/10 text-white hover:bg-white/5 gap-2 h-12">
                      <MessageSquare className="w-4 h-4" /> Contact Dedicated Agent
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </>
        );

      case "My Applications":
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="flex items-center justify-between bg-[#11100F] p-4 rounded-2xl border border-white/5">
               <div className="flex gap-4">
                 <Button variant="ghost" className="bg-primary/10 text-primary hover:bg-primary/20">All Applications</Button>
                 <Button variant="ghost" className="text-muted-foreground hover:text-white">Requires Action (1)</Button>
                 <Button variant="ghost" className="text-muted-foreground hover:text-white">Completed (1)</Button>
               </div>
               <Button onClick={() => setActiveModal("new_app")} className="bg-primary text-white hover:bg-primary/90"><Plus className="w-4 h-4 mr-2"/> Start New</Button>
            </div>
            {renderApplicationsList()}
          </div>
        );

      case "Tax Incentives":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="p-8 rounded-3xl bg-[#11100F] border border-emerald-500/20 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-bl-full" />
               <Zap className="w-8 h-8 text-emerald-500 mb-6" />
               <div className="flex items-center gap-3 mb-2">
                 <h3 className="text-2xl font-display text-white">Corporate Tax Holiday</h3>
                 <span className="text-xs font-medium px-2 py-1 bg-emerald-500/10 text-emerald-500 rounded border border-emerald-500/20">Active</span>
               </div>
               <p className="text-muted-foreground mb-8">Full exemption from corporate income tax for the next 5 years for your agricultural processing plant.</p>
               <Button variant="outline" className="border-emerald-500/50 text-emerald-500 hover:bg-emerald-500/10 w-full" onClick={() => handleGenericAction("Download Tax Certificate", "Securely downloading your verified tax exemption certificate.", "Download PDF")}>
                 <Download className="w-4 h-4 mr-2"/> Download Certificate
               </Button>
            </div>
            <div className="p-8 rounded-3xl bg-[#11100F] border border-white/5 hover:border-white/20 transition-all">
               <ShieldCheck className="w-8 h-8 text-muted-foreground mb-6" />
               <h3 className="text-2xl font-display text-white mb-2">Import Duty Exemption</h3>
               <p className="text-muted-foreground mb-8">Waive import duties on specialized machinery and materials required for project setup.</p>
               <Button className="w-full bg-white/5 text-white hover:bg-white/10" onClick={() => setActiveModal("new_app")}>Apply for Exemption</Button>
            </div>
          </div>
        );

      case "Land Bank Registry":
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
            {[
              { name: "Koya Industrial Zone", size: "50 Hectares", type: "Manufacturing / Industrial", id: "LND-102" },
              { name: "Lungi Agri-hub", size: "200 Hectares", type: "Agriculture", id: "LND-451" },
              { name: "Freetown Tech Park", size: "5 Hectares", type: "Commercial / IT", id: "LND-899" }
            ].map((plot, i) => (
              <div key={i} className="p-6 rounded-3xl bg-[#11100F] border border-white/5 flex flex-col hover:border-primary/50 transition-colors">
                <div className="w-full h-32 bg-white/5 rounded-xl mb-6 relative overflow-hidden flex items-center justify-center border border-white/10">
                   <MapPin className="w-8 h-8 text-white/20" />
                </div>
                <div className="flex items-center justify-between mb-2">
                   <h3 className="text-lg font-medium text-white">{plot.name}</h3>
                   <span className="text-xs font-mono text-muted-foreground bg-white/5 px-2 py-1 rounded">{plot.id}</span>
                </div>
                <p className="text-sm text-primary mb-1">{plot.size}</p>
                <p className="text-sm text-muted-foreground mb-6">{plot.type}</p>
                <Button onClick={() => handleGenericAction(`Request Plot: ${plot.name}`, "This action will initiate a formal land allocation request with the Ministry of Lands.", "Submit Request")} className="w-full mt-auto bg-primary text-white hover:bg-primary/90">Request Allocation</Button>
              </div>
            ))}
          </div>
        );

      case "Corporate Registry":
        return (
          <div className="flex items-center justify-center min-h-[50vh] animate-in fade-in slide-in-from-bottom-4 duration-300">
             <div className="w-full max-w-2xl bg-[#11100F] border border-white/10 rounded-3xl p-10 relative overflow-hidden text-center">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay"></div>
                <Landmark className="w-12 h-12 text-primary mx-auto mb-6" />
                <h3 className="text-sm font-mono tracking-widest text-muted-foreground uppercase mb-2">Republic of Sierra Leone</h3>
                <h2 className="text-3xl font-display text-white mb-2">Certificate of Incorporation</h2>
                <h1 className="text-4xl text-primary font-serif italic mb-8 mt-6">Global Holdings LLC</h1>
                <div className="grid grid-cols-2 gap-4 text-left max-w-sm mx-auto mb-10">
                   <div>
                     <p className="text-xs text-muted-foreground uppercase">Reg Number</p>
                     <p className="text-white font-mono">SL-2026-9812</p>
                   </div>
                   <div>
                     <p className="text-xs text-muted-foreground uppercase">Date of Issue</p>
                     <p className="text-white font-mono">10 Jan 2026</p>
                   </div>
                </div>
                <Button variant="outline" className="border-white/10 text-white hover:bg-white/5" onClick={() => handleGenericAction("Download Registration", "Securely downloading official incorporation documents.", "Download PDF")}><Download className="w-4 h-4 mr-2"/> Download Official Copy</Button>
             </div>
          </div>
        );

      case "Official Documents":
        return (
          <div className="bg-[#11100F] border border-white/5 rounded-3xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
             {[
               { name: "Foreign Investment Law 2025.pdf", size: "2.4 MB" },
               { name: "EPA Environmental Guidelines.pdf", size: "5.1 MB" },
               { name: "Tax Codes & Incentives Directory.pdf", size: "1.2 MB" },
               { name: "Labor Law & Employment Standards.pdf", size: "3.8 MB" },
             ].map((doc, i) => (
                <div key={i} className="flex items-center justify-between p-6 border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                   <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center text-red-500">
                         <FileText className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-white font-medium">{doc.name}</p>
                        <p className="text-sm text-muted-foreground">{doc.size}</p>
                      </div>
                   </div>
                   <Button variant="ghost" onClick={() => handleGenericAction(`Download ${doc.name}`, "Accessing secure document repository...", "Download")} className="text-muted-foreground hover:text-white"><Download className="w-4 h-4"/></Button>
                </div>
             ))}
          </div>
        );

      case "NIB Support":
        return (
          <div className="flex h-[60vh] bg-[#11100F] border border-white/5 rounded-3xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
             <div className="flex-1 flex flex-col p-6">
                <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-4">
                   <div className="flex justify-start">
                      <div className="bg-white/5 border border-white/10 rounded-2xl rounded-tl-none p-4 max-w-[80%] text-sm text-white/90">
                        Welcome to NIB Dedicated Support. How can we assist Global Holdings LLC today?
                      </div>
                   </div>
                   <div className="flex justify-end">
                      <div className="bg-primary/20 border border-primary/30 rounded-2xl rounded-tr-none p-4 max-w-[80%] text-sm text-primary">
                        Im looking to check on the status of my Solar Farm Land Allocation. What is delaying it?
                      </div>
                   </div>
                   <div className="flex justify-start">
                      <div className="bg-white/5 border border-white/10 rounded-2xl rounded-tl-none p-4 max-w-[80%] text-sm text-white/90">
                        I can look into that right away. It appears Ministry of Lands is currently conducting the final grid-suitability check. It should be approved within 48 hours.
                      </div>
                   </div>
                </div>
                <form onSubmit={(e) => { e.preventDefault(); handleGenericAction("Send Message", "Message would be sent to your dedicated case officer.", "Send"); }} className="relative flex items-center mt-auto">
                  <Input placeholder="Type your message to support..." className="h-12 bg-white/5 border-white/10 text-white pr-12 rounded-full" />
                  <Button type="submit" size="icon" className="absolute right-1 w-10 h-10 rounded-full bg-primary hover:bg-primary/90 text-white"><Send className="w-4 h-4"/></Button>
                </form>
             </div>
             <div className="w-72 bg-white/[0.02] border-l border-white/5 p-6 flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-4">
                  <Building2 className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-white font-medium mb-1">Dedicated Agent</h3>
                <p className="text-sm text-muted-foreground mb-6">Samuel Kamara</p>
                <div className="w-full bg-white/5 rounded-xl p-4 text-left">
                  <p className="text-xs text-muted-foreground uppercase mb-1">Response Time</p>
                  <p className="text-sm text-emerald-500 font-medium">Under 2 hours</p>
                </div>
             </div>
          </div>
        );

      case "Settings":
        return (
          <div className="max-w-3xl animate-in fade-in slide-in-from-bottom-4 duration-300">
             <div className="bg-[#11100F] border border-white/5 rounded-3xl p-8 mb-8">
                <h3 className="text-xl text-white mb-6">Corporate Profile</h3>
                <div className="grid grid-cols-2 gap-6 mb-6">
                   <div className="space-y-2">
                     <Label className="text-muted-foreground">Entity Name</Label>
                     <Input defaultValue="Global Holdings LLC" className="bg-white/5 border-white/10 text-white" />
                   </div>
                   <div className="space-y-2">
                     <Label className="text-muted-foreground">Registration ID</Label>
                     <Input defaultValue="SL-2026-9812" disabled className="bg-white/5 border-white/10 text-white/50" />
                   </div>
                   <div className="space-y-2">
                     <Label className="text-muted-foreground">Primary Contact Email</Label>
                     <Input defaultValue="isatu@globalholdings.com" className="bg-white/5 border-white/10 text-white" />
                   </div>
                   <div className="space-y-2">
                     <Label className="text-muted-foreground">Phone Number</Label>
                     <Input defaultValue="+232 77 123 456" className="bg-white/5 border-white/10 text-white" />
                   </div>
                </div>
                <Button onClick={() => handleGenericAction("Save Changes", "Updating your corporate profile information across all registries.", "Save")} className="bg-primary hover:bg-primary/90 text-white">Save Changes</Button>
             </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-foreground flex overflow-hidden">
      
      {/* Modals */}
      <Modal isOpen={activeModal === "new_app"} onClose={closeModal} title="Start New Application">
        <form onSubmit={handleModalSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label className="text-white/80">Project Name</Label>
            <Input 
              required
              placeholder="E.g. Freetown Solar Initiative"
              value={formData.newAppName}
              onChange={e => setFormData({...formData, newAppName: e.target.value})}
              className="bg-white/5 border-white/10 text-white focus:border-primary/50"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-white/80">Sector</Label>
            <select 
              value={formData.newAppSector} 
              onChange={e => setFormData({...formData, newAppSector: e.target.value})}
              className="w-full h-10 px-3 rounded-md bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50"
            >
              <option className="bg-[#11100F]">Manufacturing</option>
              <option className="bg-[#11100F]">Agriculture</option>
              <option className="bg-[#11100F]">Renewable Energy</option>
              <option className="bg-[#11100F]">Tourism</option>
            </select>
          </div>
          <Button disabled={modalState !== "idle"} type="submit" className="w-full bg-primary hover:bg-primary/90 text-white mt-4">
            {modalState === "loading" ? "Initializing..." : modalState === "success" ? <Check className="w-5 h-5" /> : "Create Application"}
          </Button>
        </form>
      </Modal>

      <Modal isOpen={activeModal === "upload_tax"} onClose={closeModal} title="Upload Tax Clearance">
        <form onSubmit={handleModalSubmit} className="space-y-4">
          <div className="border-2 border-dashed border-white/10 rounded-xl p-8 text-center bg-white/[0.02] cursor-pointer hover:bg-white/5 transition-colors">
            <Upload className="w-8 h-8 mx-auto text-primary mb-3" />
            <p className="text-sm text-white font-medium mb-1">Click to upload or drag & drop</p>
            <p className="text-xs text-muted-foreground">PDF, JPG or PNG (max. 10MB)</p>
          </div>
          <Button disabled={modalState !== "idle"} type="submit" className="w-full bg-primary hover:bg-primary/90 text-white">
            {modalState === "loading" ? "Uploading & Verifying..." : modalState === "success" ? <Check className="w-5 h-5" /> : "Secure Upload"}
          </Button>
        </form>
      </Modal>

      <Modal isOpen={activeModal === "contact"} onClose={closeModal} title="Contact Dedicated Agent">
        <form onSubmit={handleModalSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label className="text-white/80">Message</Label>
            <textarea 
              required
              rows={4}
              placeholder="How can we assist your investment today?"
              value={formData.message}
              onChange={e => setFormData({...formData, message: e.target.value})}
              className="w-full px-3 py-2 rounded-md bg-white/5 border border-white/10 text-white placeholder:text-white/30 resize-none focus:outline-none focus:border-primary/50"
            />
          </div>
          <Button disabled={modalState !== "idle"} type="submit" className="w-full bg-primary hover:bg-primary/90 text-white">
            {modalState === "loading" ? "Sending..." : modalState === "success" ? <Check className="w-5 h-5" /> : "Send via Secure Channel"}
          </Button>
        </form>
      </Modal>

      <Modal isOpen={activeModal === "generic_action"} onClose={closeModal} title={genericModalData.title}>
        <form onSubmit={handleModalSubmit} className="space-y-6 flex flex-col">
          <p className="text-muted-foreground text-sm">{genericModalData.text}</p>
          <Button disabled={modalState !== "idle"} type="submit" className="w-full bg-primary hover:bg-primary/90 text-white mt-auto">
            {modalState === "loading" ? "Processing..." : modalState === "success" ? <Check className="w-5 h-5" /> : genericModalData.actionText}
          </Button>
        </form>
      </Modal>

      {/* Premium Sidebar */}
      <aside className="w-72 bg-[#11100F] border-r border-white/5 flex flex-col hidden lg:flex relative z-20">
        <div className="h-20 flex items-center px-8 border-b border-white/5">
          <Link href="/" className="flex items-center gap-2 group cursor-pointer">
            <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/30 group-hover:bg-primary/30 transition-colors">
              <Building2 className="w-5 h-5 text-primary" />
            </div>
            <span className="text-xl font-display font-medium text-white tracking-tight">Invest in Sierra Leone by Thelma</span>
          </Link>
        </div>

        <div className="flex-1 px-4 py-8 overflow-y-auto custom-scrollbar">
          <div className="space-y-1">
            <p className="px-4 text-xs font-mono text-muted-foreground/60 tracking-wider mb-4">PORTAL TRACKING</p>
            {sidebarLinks.slice(0, 5).map((link) => (
              <button
                key={link.name}
                onClick={() => setActiveTab(link.name)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all duration-200 outline-none ${
                  activeTab === link.name
                    ? "bg-primary/10 text-primary font-medium border border-primary/20" 
                    : "text-muted-foreground hover:text-white hover:bg-white/5 border border-transparent"
                }`}
              >
                <link.icon className={`w-5 h-5 transition-colors ${activeTab === link.name ? "text-primary" : "opacity-70 group-hover:text-white"}`} />
                {link.name}
              </button>
            ))}
            
            <p className="px-4 text-xs font-mono text-muted-foreground/60 tracking-wider mb-4 mt-8">ACCOUNT</p>
            {sidebarLinks.slice(5).map((link) => (
              <button
                key={link.name}
                onClick={() => setActiveTab(link.name)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all duration-200 outline-none ${
                  activeTab === link.name
                    ? "bg-primary/10 text-primary font-medium border border-primary/20" 
                    : "text-muted-foreground hover:text-white hover:bg-white/5 border border-transparent"
                }`}
              >
                <link.icon className={`w-5 h-5 transition-colors ${activeTab === link.name ? "text-primary" : "opacity-70 group-hover:text-white"}`} />
                {link.name}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 border-t border-white/5 bg-white/[0.02]">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors text-left outline-none cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary/80 to-amber-500 flex items-center justify-center text-sm font-medium text-white shadow-lg shadow-primary/20">
                  IL
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">Isatu Logcorps</p>
                  <p className="text-xs text-muted-foreground truncate">Global Holdings LLC</p>
                </div>
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-60 border-white/10 bg-[#1A1918]">
              <DropdownMenuItem onClick={() => setActiveTab("Settings")} className="focus:bg-white/5 cursor-pointer text-white">
                <Settings className="w-4 h-4 mr-2" />
                Organization Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-white/10" />
              <DropdownMenuItem asChild className="focus:bg-destructive/10 cursor-pointer">
                <Link href="/" className="flex items-center text-red-500">
                  <LogOut className="w-4 h-4 mr-2" />
                  Secure Sign Out
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </aside>

      {/* Main Engine */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden bg-[#0A0A0A] relative">
        <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />

        <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 z-10 bg-[#0A0A0A]/80 backdrop-blur-md">
          <div className="flex items-center gap-4">
             <h2 className="text-lg font-display text-white md:hidden">{activeTab}</h2>
             <div className="relative w-96 hidden md:block">
               <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
               <input
                 type="text"
                 placeholder="Search IDs, Agencies, or Applications..."
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                 className="w-full h-11 pl-11 pr-4 rounded-full border border-white/10 bg-[#11100F] text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all shadow-inner"
               />
             </div>
          </div>

          <div className="flex items-center gap-5 ml-auto">
            <div className="hidden sm:flex items-center text-sm font-mono text-white/50 px-4 py-1.5 rounded-full border border-white/10 bg-white/5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse mr-2" />
              SLIEPA Sync Active
            </div>
            <Button variant="ghost" size="icon" className="relative hover:bg-white/5 rounded-full text-muted-foreground hover:text-white transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-primary border-2 border-[#0A0A0A] rounded-full" />
            </Button>
            <Button 
              onClick={() => setActiveModal("new_app")}
              className="bg-primary text-white hover:bg-primary/90 h-11 px-6 rounded-full font-medium shadow-lg shadow-primary/20 gap-2 transition-all hover:scale-105 active:scale-95"
            >
              <Plus className="w-4 h-4" />
              New Application
            </Button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto custom-scrollbar p-8 z-10 relative">
          
          <div className="mb-10 lg:flex justify-between items-end animate-in fade-in duration-500">
            <div>
              <h1 className="text-4xl font-display tracking-tight text-white mb-2">
                {activeTab}
              </h1>
              <p className="text-muted-foreground text-lg">
                {activeTab === "Live Dashboard" && "Manage your enterprise portfolio and track agency clearances in real-time."}
                {activeTab === "My Applications" && "A comprehensive timeline of your active submissions and agency statuses."}
                {activeTab === "Tax Incentives" && "Claim and configure your national tax holidays and duty concessions."}
                {activeTab === "Land Bank Registry" && "Browse pre-cleared industrial land plots open for immediate investor allocation."}
                {activeTab === "Corporate Registry" && "Access your official local entity certifications and legal profiles."}
                {activeTab === "Official Documents" && "Download secure government policy documents and investor guides."}
                {activeTab === "NIB Support" && "Communicate directly with your assigned dedicated investor agent."}
                {activeTab === "Settings" && "Configure Global Holdings LLC's primary contact details and platform preferences."}
              </p>
            </div>
            
            {activeTab === "Live Dashboard" && (
              <div className="mt-4 lg:mt-0 px-5 py-3 rounded-2xl bg-[#11100F] border border-white/5 flex gap-8">
                 <div>
                   <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider font-mono">Profile Completion</p>
                   <div className="flex items-center gap-3">
                     <div className="w-32 h-2 rounded-full bg-white/10 overflow-hidden">
                       <div className="h-full bg-primary w-[85%] rounded-full shadow-[0_0_10px_rgba(209,101,39,0.8)]" />
                     </div>
                     <span className="text-sm font-medium text-white">85%</span>
                   </div>
                 </div>
              </div>
            )}
          </div>

          {/* Render Active Tab Engine Content */}
          {renderContent()}

        </div>
      </main>
    </div>
  );
}
