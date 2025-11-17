interface Props {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const Pagination = ({ currentPage, totalPages, onPageChange }: Props) => {
  // Logic đơn giản cho nút Previous/Next
  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };


  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }
  

  if (totalPages <= 1) {
    return null; 
  }

  return (
    <div className="pagination">
      {/* Nút Previous */}
      <button onClick={handlePrevious} disabled={currentPage === 1}>
        Previous
      </button>

   
      {pageNumbers.map((number) => (
        <button
          key={number}
          onClick={() => onPageChange(number)}
          style={{
            fontWeight: currentPage === number ? 'bold' : 'normal',
            margin: '0 5px'
          }}
        >
          {number}
        </button>
      ))}

      <button onClick={handleNext} disabled={currentPage === totalPages}>
        Next
      </button>
    </div>
  );
};