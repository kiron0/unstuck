#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> weights(n);
    for (int& weight : weights) cin >> weight;
    vector<int> sorted = weights;
    sort(sorted.begin(), sorted.end());

    vector<int> tree(n + 1), answers(n);
    for (int i = n - 1; i >= 0; i--) {
        int smaller = lower_bound(sorted.begin(), sorted.end(), weights[i]) - sorted.begin();
        for (int j = smaller; j > 0; j -= j & -j) answers[i] += tree[j];
        for (int j = smaller + 1; j <= n; j += j & -j) tree[j]++;
    }
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << answers[i];
    cout << "\n";
}
