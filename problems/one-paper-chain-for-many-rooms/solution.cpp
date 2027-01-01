#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, ring;
    cin >> n >> k >> ring;
    vector<int> next_ring(n + 1);
    for (int i = 1; i <= n; i++) cin >> next_ring[i];

    int left = n;
    for (int room = 0; room < k; room++) {
        int rooms = k - room;
        int size = (left + rooms - 1) / rooms;
        cout << (room ? " " : "") << ring;
        for (int i = 1; i < size; i++) ring = next_ring[ring];
        int following = next_ring[ring];
        next_ring[ring] = 0;
        ring = following;
        left -= size;
    }
    cout << "\n";
    for (int i = 1; i <= n; i++) cout << (i > 1 ? " " : "") << next_ring[i];
    cout << "\n";
}
