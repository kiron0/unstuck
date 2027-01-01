#include <iostream>
#include <numeric>
#include <vector>
using namespace std;

vector<int> leader;

int find_leader(int kind) {
    while (leader[kind] != kind) kind = leader[kind] = leader[leader[kind]];
    return kind;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, swaps = 0;
    cin >> n;
    leader.resize(n + 1);
    iota(leader.begin(), leader.end(), 0);
    for (int box = 0; box < n; box++) {
        int a, b;
        cin >> a >> b;
        a = find_leader(a);
        b = find_leader(b);
        if (a == b) continue;
        leader[a] = b;
        swaps++;
    }
    cout << swaps << "\n";
}
