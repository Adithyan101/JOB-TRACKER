"use client";

import { useState } from "react";
import { Button } from "./button";
import Image from "next/image";

export default function ImageTabs() {

      const [activeTab, setActiveTab] = useState("organize");

    return (
         <section className="border-t bg-white py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-6xl">
              {/* Tabs */}
              <div className="flex gap-2 justify-center mb-8">
                <Button onClick={() => setActiveTab("organize")} className={`rounded-lg px-6 py-3 text-sm font-medium transition-colors ${activeTab === "organize" ? "bg-primary text-white" : "bg-gray-200 text-gray-800"}`}>Organize Applications</Button>
                <Button onClick={()=>setActiveTab("hired")} className={`rounded-lg px-6 py-3 text-sm font-medium transition-colors ${activeTab === "hired" ? "bg-primary text-white" : "bg-gray-200 text-gray-800"}`}>Get Hired</Button>
                <Button onClick={()=>setActiveTab("boards")} className={`rounded-lg px-6 py-3 text-sm font-medium transition-colors ${activeTab === "boards" ? "bg-primary text-white" : "bg-gray-200 text-gray-800"}`}>Manage Boards</Button>
              </div>
              <div className="relative mx-auto max-w-5xl overflow-hidden rounded-lg border border-gray-200 shadow-xl">
                {activeTab === "organize" && (
                <Image
                  src="/hero-images/hero1.png"
                  alt="0"
                  width={1200}
                  height={800}
                  sizes="100vw"
                />
                )}
                {activeTab === "hired" && (
                <Image
                  src="/hero-images/hero2.png"
                  alt="0"
                  width={1200}
                  height={800}
                  sizes="100vw"
                />
                )}
                {activeTab === "boards" && (
                <Image
                  src="/hero-images/hero3.png"
                  alt="0"
                  width={1200}
                  height={800}
                  sizes="100vw"
                />
                )}
              </div>
            </div>
          </div>
        </section>
    )
}
 