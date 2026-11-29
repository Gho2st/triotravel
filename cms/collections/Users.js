// Konta do panelu CMS. "Administrator" widzi wszystko, "Redaktor" edytuje treści.
export const Users = {
  slug: "users",
  labels: { singular: "Użytkownik", plural: "Użytkownicy" },
  auth: true,
  admin: {
    useAsTitle: "email",
    group: "Ustawienia",
  },
  access: {
    // tylko administrator zarządza kontami
    create: ({ req }) => req.user?.role === "admin",
    delete: ({ req }) => req.user?.role === "admin",
    update: ({ req, id }) => req.user?.role === "admin" || req.user?.id === id,
  },
  hooks: {
    beforeChange: [
      // pierwsze konto w systemie zawsze jest administratorem
      async ({ data, operation, req }) => {
        if (operation !== "create") return data;
        const { totalDocs } = await req.payload.count({
          collection: "users",
          overrideAccess: true,
        });
        return totalDocs === 0 ? { ...data, role: "admin" } : data;
      },
    ],
  },
  fields: [
    { name: "name", type: "text", label: "Imię" },
    {
      name: "role",
      type: "select",
      label: "Rola",
      required: true,
      defaultValue: "editor",
      options: [
        { label: "Administrator", value: "admin" },
        { label: "Redaktor", value: "editor" },
      ],
      access: {
        // rolę może zmienić tylko administrator
        update: ({ req }) => req.user?.role === "admin",
      },
    },
  ],
};
