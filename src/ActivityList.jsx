import ActivityItem from "./ActivityItem";

function ActivityList({ items, onHapus }) {
  return (
    <div>
      {items.map((item, index) => (
        <ActivityItem
          key={item.id}
          nomor={index + 1}
          nama={item.nama}
          // Memastikan ID yang benar dikirim ke fungsi hapus
          onHapus={() => onHapus(item.id)} 
        />
      ))}
    </div>
  );
}

export default ActivityList;