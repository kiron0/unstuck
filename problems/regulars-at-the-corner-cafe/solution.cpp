#include <iostream>
#include <unordered_map>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> guests(n), until_now(n), tree(n + 1);
    unordered_map<int, int> visits;
    for (int i = 0; i < n; i++) {
        cin >> guests[i];
        until_now[i] = ++visits[guests[i]];
    }
    long long pairs = 0;
    for (int i = n - 1; i >= 0; i--) {
        for (int k = until_now[i] - 1; k > 0; k -= k & -k) pairs += tree[k];
        for (int k = visits[guests[i]] - until_now[i] + 1; k <= n; k += k & -k) tree[k]++;
    }
    cout << pairs << "\n";
}
