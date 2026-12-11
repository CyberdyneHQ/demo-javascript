const items = [
  { id: 1, name: "alpha", active: true },
  { id: 2, name: "beta", active: false },
  { id: 3, name: "gamma", active: true },
];

export function formatItems(list, prefix = "item") {
  return list
    .filter((x) => {
      return x.active === true;
    })
    .map(function (x) {
      return `${prefix}:${x.id}-${x.name}`;
    });
}

export const summarize = (data) => {
  const result = {
    count: data.length,
    first: data[0] || null,
    joined: data.join(", "),
  };
  return result;
};
