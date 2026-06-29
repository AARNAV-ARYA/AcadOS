import React from "react";

export default function AdminPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-brand-danger text-3xl font-bold tracking-tight">Admin</h1>
      <p className="text-muted-foreground">
        Manage users, adjust feature flags, and monitor database telemetry.
      </p>
    </div>
  );
}
