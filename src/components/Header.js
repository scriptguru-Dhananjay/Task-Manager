import Image from "next/image";

export default function Header() {
  return (
    <div className="p-6 pb-0">
      <div className="max-w-7xl mx-auto flex flex-row items-center justify-center space-x-5">
        <h1 className="text-4xl font-bold text-gray-900 mb-2 text-center">
          Task Manager
        </h1>
        <Image src="/logo3.png" alt="logo" height={50} width={50} />
      </div>
    </div>
  );
}
