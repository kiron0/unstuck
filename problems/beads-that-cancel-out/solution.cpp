#include <iostream>
#include <unordered_map>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, first;
    cin >> n >> first;
    vector<long long> values(n + 1);
    vector<int> after(n + 1);
    for (int bead = 1; bead <= n; bead++) cin >> values[bead];
    for (int bead = 1; bead <= n; bead++) cin >> after[bead];
    after[0] = first;

    unordered_map<long long, int> last = {{0, 0}};
    long long total = 0;
    for (int bead = first; bead != 0; bead = after[bead]) {
        total += values[bead];
        last[total] = bead;
    }

    vector<int> stay;
    total = 0;
    for (int bead = after[last[0]]; bead != 0; bead = after[last[total]]) {
        stay.push_back(bead);
        total += values[bead];
    }
    if (stay.empty()) stay.push_back(0);
    for (size_t i = 0; i < stay.size(); i++) cout << (i ? " " : "") << stay[i];
    cout << "\n";
}
