import { redirect } from "next/navigation";

const DestinationDetailsPage = async ({ params }) => {
  const { id } = await params;
  redirect(`/cars/${id}`);
};

export default DestinationDetailsPage;
