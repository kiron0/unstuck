#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, start;
    cin >> n >> start;
    vector<int> above(n + 1), size(n + 1, 1);
    for (int room = 2; room <= n; room++) cin >> above[room];
    for (int room = n; room > 1; room--) size[above[room]] += size[room];
    int best = above[start], most = n - size[start];
    for (int room = start + 1; room <= n; room++) {
        if (above[room] == start && size[room] > most) {
            best = room;
            most = size[room];
        }
    }
    cout << best << " " << most << "\n";
}
