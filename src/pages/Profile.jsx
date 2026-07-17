import React from "react";
import {
  IconMail,
  IconSchool,
  IconMapPin,
  IconPhone,
  IconUserCircle,
} from "@tabler/icons-react";

const Profile = () => {
  return (
    <div className="max-w-5xl mx-auto">

      <h1 className="text-4xl font-bold mb-8">
        Profile
      </h1>

      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">

        <div className="flex items-center gap-8">

          <div className="w-32 h-32 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center">
            <IconUserCircle size={80} />
          </div>

          <div>

            <h2 className="text-3xl font-bold">
              Krish Kataria
            </h2>

            <p className="text-zinc-400 mt-2">
              Computer Engineering Student
            </p>

          </div>

        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-10">

          <div className="flex items-center gap-3 bg-zinc-800 rounded-xl p-4">
            <IconMail />
            krish@example.com
          </div>

          <div className="flex items-center gap-3 bg-zinc-800 rounded-xl p-4">
            <IconPhone />
            +91 XXXXX XXXXX
          </div>

          <div className="flex items-center gap-3 bg-zinc-800 rounded-xl p-4">
            <IconSchool />
            Thapar Institute of Engineering
          </div>

          <div className="flex items-center gap-3 bg-zinc-800 rounded-xl p-4">
            <IconMapPin />
            Patiala, Punjab
          </div>

        </div>

      </div>

    </div>
  );
};

export default Profile;