function ActivityItem({ nomor, nama, onHapus }) {
  return (
    <div style={styles.item}>
      <span style={styles.nomor}>{nomor}.</span>
      <span style={styles.nama}>{nama}</span>
      <button style={styles.btnHapus} onClick={onHapus}>
        Hapus
      </button>
    </div>
  );
}

export default ActivityItem;