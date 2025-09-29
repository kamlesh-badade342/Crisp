import ResumeUpload from '../ResumeUpload';

export default function ResumeUploadExample() {
  return (
    <div className="p-6 max-w-2xl mx-auto">
      <ResumeUpload 
        onResumeUploaded={(data) => {
          console.log('Resume data:', data);
        }}
        onStartInterview={() => {
          console.log('Starting interview');
        }}
      />
    </div>
  );
}