import React, { useState } from "react";
import {
  IconMoon,
  IconBell,
  IconLock,
  IconInfoCircle,
} from "@tabler/icons-react";

const Settings = () => {
  const [notification, setNotification] = useState(true);

  return (
    <div className="max-w-5xl mx-auto">

      <h1 className="text-4xl font-bold mb-8">
        Settings
      </h1>

      <div className="space-y-6">




        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex justify-between items-center">

          <div className="flex items-center gap-3">
            <IconBell />
            <span>Notifications</span>
          </div>

          <input
            type="checkbox"
            checked={notification}
            onChange={() => setNotification(!notification)}
            className="w-5 h-5 accent-blue-600"
          />

        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex items-center gap-3">

          <IconLock />

          <div>

            <h2 className="font-semibold">
              Privacy
            </h2>

            <p className="text-zinc-400 text-sm">
              Your data is stored locally on your device.
            </p>

          </div>

        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex items-center gap-3">

          <IconInfoCircle />

          <div>

            <h2 className="font-semibold">
              About EduHub
            </h2>

            <p className="text-zinc-400 text-sm">
              Version 1.0 • Built using React & Tailwind CSS
            </p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Settings;